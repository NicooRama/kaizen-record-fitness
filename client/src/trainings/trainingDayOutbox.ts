import {useEffect, useSyncExternalStore} from "react";
import {createStore, get, set} from "idb-keyval";
import {createDayOutbox, Outbox, OutboxStorage} from "./dayOutbox";
import {TrainingService} from "./training.service";
import {getCurrentUserId} from "../authentication/auth0Session";
import {queryClient} from "../core/queryClient";
import {NotifierService} from "../shared/notifier.service";
import {TrainingMessages} from "./training.messages";
import {useOnline} from "../shared/network";
import {useLoggedIn} from "../authentication/authentication.hooks";
import {waitForSession} from "../core/axios";

/** Con mala señal un pedido puede quedar colgado: pasado este tiempo se da por perdido y el día queda en la cola. */
const SEND_TIMEOUT_MS = 10000;
/** Cada cuánto se reintenta mandar la cola mientras tenga algo. */
const RETRY_INTERVAL_MS = 30000;

const idbStorage = (): OutboxStorage => {
    let store: ReturnType<typeof createStore> | undefined;
    const lazyStore = () => store ??= createStore('kaizen-fitness-outbox', 'days');
    return {
        read: async () => (await get<Outbox>('days', lazyStore())) || {},
        write: outbox => set('days', outbox, lazyStore()),
    };
};

export const trainingDayOutbox = createDayOutbox({
    storage: idbStorage(),
    send: (trainingId, dayIndex, day) => TrainingService.updateDay(trainingId, dayIndex, day, {timeout: SEND_TIMEOUT_MS}),
    currentUser: getCurrentUserId,
    onSynced: sent => {
        // El historial de los ejercicios cambió: "la última vez" y el detalle de ejercicio lo vuelven a pedir.
        queryClient.invalidateQueries({queryKey: ['trainings', 'exerciseHistory']});
        NotifierService.showSuccess(sent.length === 1 ? TrainingMessages.SYNC_ONE_SUCCESS : TrainingMessages.SYNC_MANY_SUCCESS(sent.length));
    },
    onDropped: () => NotifierService.showError(TrainingMessages.SYNC_DROPPED_ERROR),
});

/** Cuántos días registrados sin conexión faltan mandar. */
export const usePendingDaysCount = () => useSyncExternalStore(trainingDayOutbox.subscribe, trainingDayOutbox.getCount);

/**
 * Manda la cola al abrir la app, cuando vuelve la conexión, al volver a la
 * app y cada tanto mientras quede algo (con mala señal el navegador puede
 * decir que hay conexión y los pedidos fallar igual).
 */
export const useDayOutboxSync = () => {
    const online = useOnline();
    const count = usePendingDaysCount();
    const isLoggedIn = useLoggedIn();

    // También al entrar: lo que quedó en la cola cuando venció la sesión.
    useEffect(() => {
        if (online && isLoggedIn) waitForSession().then(() => trainingDayOutbox.sync()).catch(() => undefined);
    }, [online, isLoggedIn]);

    useEffect(() => {
        const onVisible = () => {
            if (document.visibilityState === 'visible') trainingDayOutbox.sync().catch(() => undefined);
        };
        document.addEventListener('visibilitychange', onVisible);
        return () => document.removeEventListener('visibilitychange', onVisible);
    }, []);

    useEffect(() => {
        if (!online || count === 0) return;
        const interval = setInterval(() => trainingDayOutbox.sync().catch(() => undefined), RETRY_INTERVAL_MS);
        return () => clearInterval(interval);
    }, [online, count]);
};

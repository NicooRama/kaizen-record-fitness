import {useCallback, useEffect, useRef, useState} from "react";
import {TrainingDay} from "./training.interface";
import {useSaveTrainingDay} from "./training.hooks";
import {toDayPayload} from "./trainingDay.utils";
import {usePendingDaysCount} from "./trainingDayOutbox";

/** Cuánto se espera después del último cambio para guardar: lo justo para no mandar un pedido por tecla. */
const SAVE_DELAY_MS = 1200;

/** `queued`: sin conexión, quedó guardado en el dispositivo y se manda cuando vuelve. */
export type AutosaveStatus = 'idle' | 'pending' | 'saving' | 'saved' | 'queued' | 'error';

/**
 * El día que se está registrando, con autoguardado.
 *
 * Cada cambio se aplica al toque en pantalla y se guarda solo al rato de dejar
 * de escribir. Si se sale de la pantalla (o se toca "Terminar día") con algo
 * pendiente, se guarda en ese momento; si se cierra la pestaña, el navegador
 * avisa. Sin conexión, el día queda en la cola del dispositivo. Un error del
 * server no pierde lo escrito: el próximo cambio vuelve a intentar.
 */
export const useAutosaveDay = (trainingId: string, dayIndex: number, initialDay: TrainingDay) => {
    const [day, setDay] = useState(initialDay);
    const [status, setStatus] = useState<AutosaveStatus>('idle');
    const dayRef = useRef(initialDay);
    /** Hay cambios que todavía no se mandaron. */
    const dirty = useRef(false);
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
    const {mutateAsync} = useSaveTrainingDay(trainingId);
    const pendingDays = usePendingDaysCount();
    const save = useRef(mutateAsync);

    useEffect(() => {
        save.current = mutateAsync;
    }, [mutateAsync]);

    const flush = useCallback(async () => {
        clearTimeout(timer.current);
        if (!dirty.current) return;
        dirty.current = false;
        setStatus('saving');
        try {
            const result = await save.current({dayIndex, day: toDayPayload(dayRef.current)});
            setStatus(dirty.current ? 'pending' : result);
        } catch {
            dirty.current = true;
            setStatus('error');
        }
    }, [dayIndex]);

    const update = useCallback((updater: (day: TrainingDay) => TrainingDay) => {
        const next = updater(dayRef.current);
        dayRef.current = next;
        dirty.current = true;
        setDay(next);
        setStatus('pending');
        clearTimeout(timer.current);
        timer.current = setTimeout(flush, SAVE_DELAY_MS);
    }, [flush]);

    // Al salir de la pantalla con cambios sin guardar, se guardan igual.
    useEffect(() => () => {
        clearTimeout(timer.current);
        if (dirty.current) save.current({dayIndex, day: toDayPayload(dayRef.current)}).catch(() => undefined);
    }, [dayIndex]);

    // Cerrar la pestaña con un guardado pendiente: el navegador pregunta.
    useEffect(() => {
        const warn = (event: BeforeUnloadEvent) => {
            if (dirty.current) event.preventDefault();
        };
        window.addEventListener('beforeunload', warn);
        return () => window.removeEventListener('beforeunload', warn);
    }, []);

    // Lo que quedó en la cola se mandó solo (volvió la señal): ya está guardado.
    return {day, update, status: status === 'queued' && pendingDays === 0 ? 'saved' : status, flush};
};

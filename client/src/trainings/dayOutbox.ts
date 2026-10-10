import {Training, TrainingDay} from "./training.interface";
import {isNetworkError, isOnline} from "../shared/network";

/**
 * La cola de días registrados sin conexión.
 *
 * Cada guardado de un día pasa por acá: primero se escribe en el dispositivo y
 * después se manda. Si no hay señal queda guardado y se manda solo cuando
 * vuelve. Cada pedido lleva el día completo, así que por día alcanza con la
 * última versión; los envíos van de a uno, en orden, para que una versión
 * vieja nunca pise a una nueva.
 */

export interface PendingDay {
    userId: string;
    trainingId: string;
    dayIndex: number;
    day: TrainingDay;
    queuedAt: number;
}

export type Outbox = Record<string, PendingDay>;

export interface OutboxStorage {
    read: () => Promise<Outbox>;
    write: (outbox: Outbox) => Promise<void>;
}

export type SaveResult = 'saved' | 'queued';

interface Options {
    storage: OutboxStorage;
    send: (trainingId: string, dayIndex: number, day: TrainingDay) => Promise<unknown>;
    /** El usuario logueado: cada uno manda solo lo suyo. */
    currentUser: () => string | undefined;
    /** Se mandaron días que habían quedado en la cola (no el que se acaba de guardar). */
    onSynced?: (sent: PendingDay[]) => void;
    /** El server rechazó un día de la cola: se descarta para no reintentarlo para siempre. */
    onDropped?: (dropped: PendingDay, error: unknown) => void;
    now?: () => number;
}

export const outboxKey = (trainingId: string, dayIndex: number) => `${trainingId}:${dayIndex}`;

export const createDayOutbox = ({storage, send, currentUser, onSynced, onDropped, now = Date.now}: Options) => {
    let chain: Promise<unknown> = Promise.resolve();
    /** Todo lo que lee o escribe la cola va en fila: dos envíos del mismo día nunca se cruzan. */
    const serial = <T>(task: () => Promise<T>): Promise<T> => {
        const run = chain.then(task, task);
        chain = run.catch(() => undefined);
        return run;
    };

    let count = 0;
    const listeners = new Set<() => void>();
    const setCount = (outbox: Outbox) => {
        const user = currentUser();
        const next = Object.values(outbox).filter(entry => entry.userId === user).length;
        if (next === count) return;
        count = next;
        listeners.forEach(listener => listener());
    };

    const remove = async (key: string, queuedAt: number) => {
        const outbox = await storage.read();
        // Si mientras se mandaba llegó una versión más nueva, esa queda para el próximo envío.
        if (outbox[key]?.queuedAt === queuedAt) delete outbox[key];
        await storage.write(outbox);
        setCount(outbox);
    };

    /** Manda un día de la cola. `queued` si no hubo forma de que llegue; si el server lo rechaza, se descarta y tira el error. */
    const sendEntry = async (entry: PendingDay): Promise<SaveResult> => {
        if (!isOnline()) return 'queued';
        const key = outboxKey(entry.trainingId, entry.dayIndex);
        try {
            await send(entry.trainingId, entry.dayIndex, entry.day);
        } catch (error) {
            // Sin señal, o la sesión venció (401): queda en la cola y se manda al volver a entrar.
            if (isNetworkError(error) || (error as any)?.response?.status === 401) return 'queued';
            await remove(key, entry.queuedAt);
            throw error;
        }
        await remove(key, entry.queuedAt);
        return 'saved';
    };

    const save = (trainingId: string, dayIndex: number, day: TrainingDay) => serial(async () => {
        const userId = currentUser();
        if (!userId) throw new Error('Sin sesión');
        const outbox = await storage.read();
        const entry = {userId, trainingId, dayIndex, day, queuedAt: Math.max(now(), (outbox[outboxKey(trainingId, dayIndex)]?.queuedAt ?? 0) + 1)};
        outbox[outboxKey(trainingId, dayIndex)] = entry;
        await storage.write(outbox);
        setCount(outbox);
        return sendEntry(entry);
    });

    const pending = async () => {
        const user = currentUser();
        const outbox = await storage.read();
        setCount(outbox);
        return Object.values(outbox).filter(entry => entry.userId === user).sort((a, b) => a.queuedAt - b.queuedAt);
    };

    /** Manda lo que quedó en la cola, del más viejo al más nuevo. Si no hay señal, frena y espera al próximo intento. */
    const sync = () => serial(async () => {
        const sent: PendingDay[] = [];
        for (const entry of await pending()) {
            try {
                if (await sendEntry(entry) === 'queued') break;
                sent.push(entry);
            } catch (error) {
                onDropped?.(entry, error);
            }
        }
        if (sent.length > 0) onSynced?.(sent);
        return sent.length;
    });

    /** El entrenamiento como lo ve el usuario: lo que trajo el server con los días que todavía no se mandaron encima. */
    const apply = async (training: Training): Promise<Training> => {
        const entries = (await pending()).filter(entry => entry.trainingId === training._id && entry.dayIndex < training.days.length);
        if (entries.length === 0) return training;
        const days = [...training.days];
        entries.forEach(entry => days[entry.dayIndex] = entry.day);
        return {...training, days};
    };

    return {
        save,
        sync,
        pending,
        apply,
        getCount: () => count,
        subscribe: (listener: () => void) => {
            listeners.add(listener);
            return () => listeners.delete(listener);
        },
    };
};

export type DayOutbox = ReturnType<typeof createDayOutbox>;

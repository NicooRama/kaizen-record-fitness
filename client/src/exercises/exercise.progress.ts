import {PerformedSet, TrainingExerciseHistory, TrainingExerciseRecord} from "../trainings/training.interface";
import {formatNumber} from "../shared/utils/number.utils";

/**
 * Lo que muestra el bloque "Progreso" del detalle de un ejercicio, calculado a
 * partir del historial de entrenamientos. Son funciones puras para poder
 * testearlas sin montar nada.
 */

export type ProgressMetric = 'weight' | 'reps' | 'volume';

export interface Session {
    id: string;
    date: string;
    /** Dónde se registró: para abrir ese día del entrenamiento. */
    trainingId?: string;
    dayIndex?: number;
    sets: NumericSet[];
    bestSetIndex: number;
    maxWeight: number;
    maxReps: number;
    volume: number;
}

export interface BestSet {
    set: NumericSet;
    date: string;
    session: Session;
}

/** La fecha en que se creó un documento, sacada de su ObjectId (los primeros 8 hex son los segundos). */
const objectIdDate = (id?: string) => id && /^[0-9a-f]{24}$/i.test(id) ? new Date(parseInt(id.slice(0, 8), 16) * 1000).toISOString() : undefined;

/**
 * Cuándo se hizo el ejercicio. Muchos registros viejos no tienen ninguna fecha
 * propia (ni `updatedAt` ni en las series): para no perderlos del historial ni
 * del récord, se usa la fecha en que se creó el entrenamiento.
 */
const recordDate = (record: TrainingExerciseRecord) =>
    record.dayDate || record.updatedAt || record.createdAt || record.performedSets.find(set => set.updatedAt)?.updatedAt || objectIdDate(record.trainingId);

/** `value` llega como texto desde el server ("10"); se pasa a número para no comparar "8" > "10" como texto. */
const toNumber = (value: unknown) => {
    const number = Number(value);
    return Number.isFinite(number) ? number : 0;
};

/** Una serie hecha con `value` y `weight` ya como números. */
export type NumericSet = PerformedSet & { value: number, weight: number };

const normalizeSet = (set: PerformedSet): NumericSet => ({...set, value: toNumber(set.value), weight: toNumber(set.weight)});

const isPerformed = (set: NumericSet) => set.value > 0 || set.weight > 0;

/** Estimación de 1RM (Epley). Sirve para comparar series con distinta carga y repeticiones. */
export const estimatedOneRepMax = (set: NumericSet) => (set.weight || 0) * (1 + (set.value || 0) / 30);

const bestSetIndex = (sets: NumericSet[]) =>
    sets.reduce((best, set, index) => estimatedOneRepMax(set) > estimatedOneRepMax(sets[best]) ? index : best, 0);

/** Una sesión por cada vez que se registró el ejercicio con al menos una serie hecha, de la más vieja a la más nueva. */
export const toSessions = (history?: TrainingExerciseHistory | null): Session[] =>
    (history?.exercises || [])
        .map(record => ({record, date: recordDate(record), sets: (record.performedSets || []).map(normalizeSet).filter(isPerformed)}))
        .filter(({date, sets}) => !!date && sets.length > 0)
        .sort((a, b) => new Date(a.date as string).getTime() - new Date(b.date as string).getTime())
        .map(({record, date, sets}) => ({
            id: record._id,
            date: date as string,
            trainingId: record.trainingId,
            dayIndex: record.dayIndex,
            sets,
            bestSetIndex: bestSetIndex(sets),
            maxWeight: Math.max(...sets.map(set => set.weight || 0)),
            maxReps: Math.max(...sets.map(set => set.value || 0)),
            volume: sets.reduce((total, set) => total + (set.value || 0) * (set.weight || 0), 0),
        }));

/** El récord: la serie con más carga y, a igual carga, la de más repeticiones. */
export const personalRecord = (sessions: Session[]): BestSet | null =>
    sessions.reduce<BestSet | null>((best, session) => {
        session.sets.forEach(set => {
            const isBetter = !best
                || set.weight > best.set.weight
                || (set.weight === best.set.weight && set.value > best.set.value);
            if (isBetter) best = {set, date: session.date, session};
        });
        return best;
    }, null);

export const metricValue =(session: Session, metric: ProgressMetric) => {
    switch (metric) {
        case 'reps':
            return session.maxReps;
        case 'volume':
            return session.volume;
        default:
            return session.maxWeight;
    }
};

/** Cuánto cambió la carga máxima entre la primera y la última sesión de los últimos `days` días. */
export const progressInLast = (sessions: Session[], days: number, now: Date = new Date()) => {
    const since = now.getTime() - days * 24 * 60 * 60 * 1000;
    const recent = sessions.filter(session => new Date(session.date).getTime() >= since);
    if (recent.length < 2) return null;
    const from = recent[0].maxWeight;
    const to = recent[recent.length - 1].maxWeight;
    return {from, to, delta: to - from};
};

/** "10 × 55" (reps × kg), o solo las repeticiones si no hubo carga. */
export const formatSet = (set: NumericSet) => {
    const isTime = set.type === 'time';
    const value = isTime ? `${formatNumber(set.value)} s` : formatNumber(set.value);
    if (set.weight) return `${value} × ${formatNumber(set.weight)}`;
    return isTime ? value : `${value} reps`;
};

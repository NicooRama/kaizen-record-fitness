import {
    NextSet,
    PerformedSet,
    Training,
    TrainingDay,
    TrainingExercise,
    TrainingExerciseHistory,
    TrainingExerciseRecord,
} from "./training.interface";
import {Routine, RoutineDay} from "../routines/routine.interface";
import {objectId} from "../shared/utils/objectId";
import {toFormRoutine, toRoutinePayload} from "../routines/routineForm.utils";

/**
 * La lógica de entrenamientos como funciones puras: semanas, estados de días y
 * ejercicios, armado de semanas nuevas y "lo que hiciste la última vez".
 */

const DAY = 24 * 60 * 60 * 1000;

/** Cuántos días tiene cada semana: los de la rutina que se copió al crear el entrenamiento. */
export const daysPerWeek = (training: Training) => Math.max(1, training.routine?.days?.length || 1);

export interface TrainingWeek {
    index: number;
    days: { day: TrainingDay, index: number }[];
}

/** Los días agrupados en semanas, con su índice global (el que usa la API para guardar un día). */
export const weeksOf = (training: Training): TrainingWeek[] => {
    const size = daysPerWeek(training);
    const weeks: TrainingWeek[] = [];
    training.days.forEach((day, index) => {
        const weekIndex = Math.floor(index / size);
        if (!weeks[weekIndex]) weeks[weekIndex] = {index: weekIndex, days: []};
        weeks[weekIndex].days.push({day, index});
    });
    return weeks;
};

export const weekOfDay = (training: Training, dayIndex: number) => Math.floor(dayIndex / daysPerWeek(training));

export const dayNumberInWeek = (training: Training, dayIndex: number) => dayIndex % daysPerWeek(training);

const toNumber = (value: unknown) => {
    if (value === '' || value === null || value === undefined) return NaN;
    return Number(String(value).replace(',', '.'));
};

/**
 * Una serie está hecha cuando tiene la cantidad (reps, segundos…) y los kg; en
 * un ejercicio sin carga se cargan 0 kg.
 *
 * Las series de antes del rediseño que no tienen el campo `weight` se cuentan
 * con la cantidad sola: son casi todas de ejercicios sin carga, y exigirles
 * peso dejaba "en curso" días que se terminaron hace meses.
 */
export const isSetDone = (set: PerformedSet) => {
    if (!(toNumber(set.value) > 0)) return false;
    if (set.weight === undefined) return true;
    return Number.isFinite(toNumber(set.weight)) && toNumber(set.weight) >= 0;
};

export const setsDone = (exercise: TrainingExercise) => exercise.performedSets.filter(isSetDone).length;

export const isExerciseDone = (exercise: TrainingExercise) =>
    exercise.performedSets.length > 0 && exercise.performedSets.every(isSetDone);

export const dayExercises = (day: TrainingDay) => day.exerciseGroups.flatMap(group => group.exercises);

export type DayStatus = 'done' | 'partial' | 'empty';

export const dayStatus = (day: TrainingDay): DayStatus => {
    const exercises = dayExercises(day);
    if (exercises.length > 0 && exercises.every(isExerciseDone)) return 'done';
    if (exercises.some(exercise => setsDone(exercise) > 0)) return 'partial';
    return 'empty';
};

export const dayStatusLabel = (status: DayStatus) => ({done: 'registrado', partial: 'en curso', empty: 'sin registrar'}[status]);

/** La semana "actual": la última que tiene algo registrado (o la primera si no hay nada). */
export const currentWeekIndex = (training: Training) => {
    const weeks = weeksOf(training);
    for (let i = weeks.length - 1; i >= 0; i--) {
        if (weeks[i].days.some(({day}) => dayStatus(day) !== 'empty')) return i;
    }
    return 0;
};

/**
 * El próximo día para registrar: el primero sin completar de la semana actual o
 * de las siguientes. `undefined` si está todo completo (toca agregar una semana).
 */
export const nextDayIndex = (training: Training): number | undefined => {
    const from = currentWeekIndex(training) * daysPerWeek(training);
    for (let i = from; i < training.days.length; i++) {
        if (dayStatus(training.days[i]) !== 'done') return i;
    }
    return undefined;
};

/** Cuántos días de la semana actual están completos, sobre el total. */
export const currentWeekProgress = (training: Training) => {
    const week = weeksOf(training)[currentWeekIndex(training)];
    if (!week) return {done: 0, total: 0};
    return {done: week.days.filter(({day}) => dayStatus(day) === 'done').length, total: week.days.length};
};

const ACTIVE_WINDOW_DAYS = 30;

const createdAtOf = (id?: string) => id && /^[0-9a-f]{24}$/i.test(id) ? new Date(parseInt(id.slice(0, 8), 16) * 1000) : undefined;

/** Cuándo se tocó por última vez el entrenamiento (o se creó, si nunca se modificó). */
export const lastActivity = (training: Training) => {
    const date = training.updatedAt ? new Date(training.updatedAt) : training.createdAt ? new Date(training.createdAt) : createdAtOf(training._id);
    return date && !Number.isNaN(date.getTime()) ? date : undefined;
};

/**
 * "En curso": a la última semana le falta algún día y se usó en el último mes.
 * Sin la condición de fecha, los entrenamientos abandonados a mitad de semana
 * (hay varios de 2024) aparecían en curso para siempre.
 */
export const isActive = (training: Training, now: Date = new Date()) => {
    const weeks = weeksOf(training);
    const last = weeks[weeks.length - 1];
    if (!last || last.days.every(({day}) => dayStatus(day) === 'done')) return false;
    const activity = lastActivity(training);
    return !!activity && now.getTime() - activity.getTime() <= ACTIVE_WINDOW_DAYS * DAY;
};

/** Un día nuevo a partir del día de la rutina: las series objetivo y las hechas vacías, con los kg objetivo precargados. */
export const createTrainingDay = (routineDay: RoutineDay): TrainingDay => ({
    ...routineDay,
    _id: objectId(),
    date: null,
    exerciseGroups: routineDay.exerciseGroups.map(group => ({
        ...group,
        _id: objectId(),
        exercises: group.exercises.map(exercise => ({
            ...exercise,
            _id: objectId(),
            nextSet: null,
            observations: [],
            performedSets: exercise.sets.map(set => ({quantity: set.quantity, type: set.type, value: '', weight: null})),
        })),
    })),
});

/** Una semana más, armada con la copia de la rutina que tiene el entrenamiento. */
export const addWeek = (training: Training): Training => ({
    ...training,
    days: [...training.days, ...training.routine.days.map(createTrainingDay)],
});

/** El entrenamiento nuevo: una copia limpia de la rutina y la primera semana armada. */
export const newTraining = (name: string, routine: Routine): Training => {
    // Sin `userId` nulo (rutinas del sistema): la validación del server no lo acepta.
    const {userId, ...snapshot} = toRoutinePayload(toFormRoutine(routine));
    const routineCopy = userId ? {...snapshot, userId} : snapshot;
    return {name: name.trim(), routine: routineCopy, days: routineCopy.days.map(createTrainingDay)};
};

const sameExercise = (a?: { _id?: string, baseId?: string } | null, b?: { _id?: string, baseId?: string } | null) =>
    !!a && !!b && (a._id === b._id || (!!a.baseId && (a.baseId === b._id || a.baseId === b.baseId)) || (!!b.baseId && b.baseId === a._id));

/** El id con el que se pide el historial: el del ejercicio del sistema si es una copia, así trae también los registros del original. */
export const historyIdOf = (exercise: TrainingExercise) => exercise.base?.baseId || exercise.base?._id;

const hasPerformed = (record: { performedSets: PerformedSet[] }) => (record.performedSets || []).some(isSetDone);

/**
 * "Lo que hiciste la última vez" para un ejercicio del día `dayIndex`:
 *
 * 1. el último día anterior de este mismo entrenamiento en que se registró
 *    ("la última semana": el número de semana no le dice nada a quien entrena);
 * 2. si no hay (semana 1), el último registro de un entrenamiento anterior,
 *    sacado del historial del ejercicio.
 */
export const previousPerformance = (
    training: Training,
    dayIndex: number,
    exercise: TrainingExercise,
    history?: TrainingExerciseHistory | null,
): { performedSets: PerformedSet[], nextSet?: NextSet | null, observations: string[], label: string } | undefined => {
    for (let i = dayIndex - 1; i >= 0; i--) {
        const match = dayExercises(training.days[i]).find(candidate => sameExercise(candidate.base, exercise.base));
        if (match && hasPerformed(match)) {
            return {...match, label: 'la última semana'};
        }
    }

    const createdAt = createdAtOf(training._id)?.getTime() ?? Infinity;
    const previous = (history?.exercises || []).filter((record: TrainingExerciseRecord) =>
        record.trainingId !== training._id
        && hasPerformed(record)
        && (createdAtOf(record.trainingId)?.getTime() ?? 0) < createdAt);
    const last = previous[previous.length - 1];
    return last ? {...last, label: 'tu último entrenamiento'} : undefined;
};

/** Las sugerencias de una serie: la misma cantidad de la vez pasada, una menos y dos menos, con los mismos kg (0 si no tuvo carga). */
export const suggestionsFor = (previous?: PerformedSet) => {
    const value = toNumber(previous?.value);
    if (!previous || !(value > 0)) return [];
    return [value, value - 1, value - 2].filter(amount => amount > 0).map(amount => ({value: String(amount), weight: previous.weight ?? 0}));
};

/** El peso de una serie como número, o `null` si no se cargó. */
export const weightOf = (set?: PerformedSet) => {
    const weight = toNumber(set?.weight);
    return Number.isFinite(weight) && weight > 0 ? weight : null;
};

export const valueOf = (set?: PerformedSet) => {
    const value = toNumber(set?.value);
    return Number.isFinite(value) && value > 0 ? value : null;
};

/** La observación del ejercicio (el modelo guarda una lista; la pantalla edita un solo texto). */
export const observationOf = (exercise: TrainingExercise) => (exercise.observations || []).join('\n');

/** Marca la fecha del día la primera vez que se registra algo. */
export const withDate = (day: TrainingDay, now: Date = new Date()): TrainingDay =>
    day.date || dayStatus(day) === 'empty' ? day : {...day, date: now.toISOString()};

export const updateTrainingExercise = (day: TrainingDay, exerciseId: string, update: (exercise: TrainingExercise) => TrainingExercise): TrainingDay => ({
    ...day,
    exerciseGroups: day.exerciseGroups.map(group => ({
        ...group,
        exercises: group.exercises.map(exercise => exercise._id === exerciseId ? update(exercise) : exercise),
    })),
});

const normalize = (text: string) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export const matchesTrainingSearch = (training: Training, search: string) => {
    const words = normalize(search).split(/\s+/).filter(Boolean);
    const haystack = normalize(`${training.name} ${training.routine?.name || ''}`);
    return words.every(word => haystack.includes(word));
};

const MONTHS = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

/** El nombre que se propone al elegir la rutina: objetivo (o rutina) + mes y año, "Hipertrofia Octubre 2026". */
export const suggestedName = (routine: Routine, now: Date = new Date()) =>
    `${routine.goal?.trim() || routine.name} ${MONTHS[now.getMonth()]} ${now.getFullYear()}`;

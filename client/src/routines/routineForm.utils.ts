import {ExerciseGroup, ExerciseSet, ExerciseUnit, Routine, RoutineDay, RoutineExercise} from "./routine.interface";
import {Exercise} from "../exercises/exercise.interface";
import {objectId} from "../shared/utils/objectId";
import {withStaticRefs} from "../exercises/exercise.utils";
import {isValidQuantity, quantityForInput, roundsOf, setTypeFor, unitOf} from "./routine.utils";

/**
 * Las operaciones del editor de días, como funciones puras sobre un día: cada
 * una devuelve un día nuevo. El formulario solo las encadena, y se testean sin
 * montar nada.
 */

export const DEFAULT_SETS = 4;
export const DEFAULT_ROUNDS = 3;

export const createSet = (quantity = ''): ExerciseSet => ({_id: objectId(), quantity, type: 'quantity', weight: null});

export const createRoutineExercise = (exercise: Exercise, setsCount = DEFAULT_SETS): RoutineExercise => ({
    _id: objectId(),
    base: exercise,
    sets: Array.from({length: setsCount}, () => createSet()),
    description: '',
    unit: 'reps',
    tempo: '',
});

export const createGroup = (exercises: RoutineExercise[], type: ExerciseGroup['type'] = 'normal'): ExerciseGroup => ({
    _id: objectId(),
    type,
    exercises,
    rest: null,
});

export const createDay = (): RoutineDay => ({
    _id: objectId(),
    description: '',
    exerciseGroups: [],
    requiredEquipments: [],
    serieType: 'conventional',
});

export const emptyRoutine = (): Routine => ({
    name: '',
    goal: '',
    type: 'cyclical',
    description: '',
    modalities: [],
    days: [createDay()],
});

const withIds = <T extends { _id?: string }>(item: T): T => item._id ? item : {...item, _id: objectId()};

/**
 * La rutina como la edita el formulario: todo con id (el drag & drop lo
 * necesita), unidad explícita en cada ejercicio y la cantidad "al fallo" del
 * formato viejo visible como "10F".
 */
export const toFormRoutine = (routine: Routine): Routine => ({
    ...routine,
    goal: routine.goal || '',
    description: routine.description || '',
    modalities: routine.modalities || [],
    days: routine.days.map(day => withIds({
        ...day,
        exerciseGroups: day.exerciseGroups.map(group => withIds({
            ...group,
            exercises: group.exercises.map(exercise => withIds({
                ...exercise,
                unit: unitOf(exercise),
                tempo: exercise.tempo || '',
                description: exercise.description || '',
                sets: exercise.sets.map(set => withIds({...set, quantity: quantityForInput(set), weight: set.weight ?? null})),
            })),
        })),
    })),
});

const mapExercise = (day: RoutineDay, exerciseId: string, update: (exercise: RoutineExercise) => RoutineExercise): RoutineDay => ({
    ...day,
    exerciseGroups: day.exerciseGroups.map(group => ({
        ...group,
        exercises: group.exercises.map(exercise => exercise._id === exerciseId ? update(exercise) : exercise),
    })),
});

export const updateExercise = (day: RoutineDay, exerciseId: string, changes: Partial<RoutineExercise>) =>
    mapExercise(day, exerciseId, exercise => ({...exercise, ...changes}));

export const updateSet = (day: RoutineDay, exerciseId: string, setIndex: number, changes: Partial<ExerciseSet>) =>
    mapExercise(day, exerciseId, exercise => ({
        ...exercise,
        sets: exercise.sets.map((set, index) => index === setIndex ? {...set, ...changes} : set),
    }));

/** Agrega una serie copiando la última, que es casi siempre lo que se quiere. */
export const addSet = (day: RoutineDay, exerciseId: string) =>
    mapExercise(day, exerciseId, exercise => {
        const last = exercise.sets[exercise.sets.length - 1];
        return {...exercise, sets: [...exercise.sets, {...createSet(last?.quantity), weight: last?.weight ?? null}]};
    });

export const removeSet = (day: RoutineDay, exerciseId: string, setIndex: number) =>
    mapExercise(day, exerciseId, exercise => ({...exercise, sets: exercise.sets.filter((_, index) => index !== setIndex)}));

/** Suma ejercicios al final del día: en uno convencional cada uno es su propio bloque; en rondas, con una serie por ronda. */
export const addExercises = (day: RoutineDay, exercises: Exercise[]): RoutineDay => {
    const setsCount = day.serieType === 'rounds' ? roundsOf(day) || DEFAULT_ROUNDS : DEFAULT_SETS;
    return {
        ...day,
        exerciseGroups: [...day.exerciseGroups, ...exercises.map(exercise => createGroup([createRoutineExercise(exercise, setsCount)]))],
    };
};

/** Saca el ejercicio; si era el último de su grupo, el grupo también se va. Una superserie de uno vuelve a ser normal. */
export const removeExercise = (day: RoutineDay, exerciseId: string): RoutineDay => ({
    ...day,
    exerciseGroups: day.exerciseGroups
        .map(group => {
            const exercises = group.exercises.filter(exercise => exercise._id !== exerciseId);
            return {...group, exercises, type: exercises.length > 1 ? group.type : 'normal' as const};
        })
        .filter(group => group.exercises.length > 0),
});

const move = <T>(list: T[], from: number, to: number) => {
    const result = [...list];
    const [item] = result.splice(from, 1);
    result.splice(to, 0, item);
    return result;
};

export const moveGroup = (day: RoutineDay, fromId: string, toId: string): RoutineDay => {
    const from = day.exerciseGroups.findIndex(group => group._id === fromId);
    const to = day.exerciseGroups.findIndex(group => group._id === toId);
    if (from < 0 || to < 0) return day;
    return {...day, exerciseGroups: move(day.exerciseGroups, from, to)};
};

export const moveExerciseInGroup = (day: RoutineDay, groupId: string, fromId: string, toId: string): RoutineDay => ({
    ...day,
    exerciseGroups: day.exerciseGroups.map(group => {
        if (group._id !== groupId) return group;
        const from = group.exercises.findIndex(exercise => exercise._id === fromId);
        const to = group.exercises.findIndex(exercise => exercise._id === toId);
        if (from < 0 || to < 0) return group;
        return {...group, exercises: move(group.exercises, from, to)};
    }),
});

/** Une el grupo con el siguiente en una superserie. El descanso al terminar es el del último. */
export const joinWithNext = (day: RoutineDay, groupId: string): RoutineDay => {
    const index = day.exerciseGroups.findIndex(group => group._id === groupId);
    const current = day.exerciseGroups[index];
    const next = day.exerciseGroups[index + 1];
    if (!current || !next) return day;
    const joined: ExerciseGroup = {...current, type: 'superset', exercises: [...current.exercises, ...next.exercises], rest: next.rest ?? current.rest ?? null};
    return {...day, exerciseGroups: [...day.exerciseGroups.slice(0, index), joined, ...day.exerciseGroups.slice(index + 2)]};
};

/** Separa una superserie: cada ejercicio vuelve a ser su propio bloque, en el mismo lugar. */
export const splitGroup = (day: RoutineDay, groupId: string): RoutineDay => ({
    ...day,
    exerciseGroups: day.exerciseGroups.flatMap(group => group._id !== groupId || group.exercises.length < 2
        ? [group]
        : group.exercises.map((exercise, index) => index === 0
            ? {...group, type: 'normal' as const, exercises: [exercise]}
            : {...createGroup([exercise]), rest: group.rest ?? null})),
});

export const updateGroup = (day: RoutineDay, groupId: string, changes: Partial<ExerciseGroup>): RoutineDay => ({
    ...day,
    exerciseGroups: day.exerciseGroups.map(group => group._id === groupId ? {...group, ...changes} : group),
});

const resizeSets = (exercise: RoutineExercise, count: number): RoutineExercise => {
    if (exercise.sets.length === count) return exercise;
    if (exercise.sets.length > count) return {...exercise, sets: exercise.sets.slice(0, count)};
    const last = exercise.sets[exercise.sets.length - 1];
    const extra = Array.from({length: count - exercise.sets.length}, () => ({...createSet(last?.quantity), weight: last?.weight ?? null}));
    return {...exercise, sets: [...exercise.sets, ...extra]};
};

/** Cambia la cantidad de rondas: cada ejercicio queda con una serie por ronda. */
export const setRounds = (day: RoutineDay, rounds: number): RoutineDay => {
    const count = Math.max(1, rounds);
    return {
        ...day,
        roundsQuantity: count,
        exerciseGroups: day.exerciseGroups.map(group => ({...group, exercises: group.exercises.map(exercise => resizeSets(exercise, count))})),
    };
};

/**
 * Pasa el día a convencional o a rondas. Las rondas no admiten superseries:
 * cada ejercicio queda en su propio bloque, en el mismo orden.
 */
export const changeSerieType = (day: RoutineDay, serieType: RoutineDay['serieType']): RoutineDay => {
    if (day.serieType === serieType) return day;
    if (serieType === 'conventional') return {...day, serieType};
    const flattened: RoutineDay = {
        ...day,
        serieType,
        exerciseGroups: day.exerciseGroups.flatMap(group => group.exercises.map((exercise, index) =>
            index === 0 ? {...group, type: 'normal' as const, exercises: [exercise]} : createGroup([exercise]))),
    };
    return setRounds(flattened, day.roundsQuantity || DEFAULT_ROUNDS);
};

/** Una copia del día con ids nuevos, para que no se mezcle con el original al arrastrar. */
export const duplicateDay = (day: RoutineDay): RoutineDay => ({
    ...day,
    _id: objectId(),
    exerciseGroups: day.exerciseGroups.map(group => ({
        ...group,
        _id: objectId(),
        exercises: group.exercises.map(exercise => ({...exercise, _id: objectId(), sets: exercise.sets.map(set => ({...set, _id: objectId()}))})),
    })),
});

export interface RoutineIssue {
    dayIndex: number;
    message: string;
}

/** Lo que impide guardar, día por día, para poder llevar al usuario a la pestaña con el problema. */
export const routineIssues = (routine: Routine): RoutineIssue[] => routine.days.flatMap((day, dayIndex) => {
    const exercises = day.exerciseGroups.flatMap(group => group.exercises);
    if (exercises.length === 0) return [{dayIndex, message: `El día ${dayIndex + 1} no tiene ejercicios`}];
    const invalid = exercises.filter(exercise => exercise.sets.length === 0 || exercise.sets.some(set => !isValidQuantity(set.quantity)));
    return invalid.map(exercise => ({
        dayIndex,
        message: `Día ${dayIndex + 1}: completá las series de "${exercise.base.name}" (un número, un rango como 8-12 o F para "al fallo")`,
    }));
});

const toNumberOrNull = (value: unknown) => value === '' || value === null || value === undefined || Number.isNaN(Number(value)) ? null : Number(value);

/**
 * La rutina lista para el server: cada serie con su `type` derivado, los kg y
 * descansos como número, y sin los campos de rondas en los días convencionales.
 * El equipo necesario de cada día lo calcula el server.
 */
export const toRoutinePayload = (routine: Routine): Routine => ({
    ...routine,
    name: routine.name.trim(),
    goal: routine.goal.trim(),
    days: routine.days.map(day => {
        const isRounds = day.serieType === 'rounds';
        const {roundsQuantity, restBetweenExercises, restBetweenRounds, ...rest} = day;
        return {
            ...rest,
            ...(isRounds ? {
                roundsQuantity: roundsOf(day),
                restBetweenExercises: toNumberOrNull(restBetweenExercises),
                restBetweenRounds: toNumberOrNull(restBetweenRounds),
            } : {}),
            exerciseGroups: day.exerciseGroups.map(group => ({
                ...group,
                type: group.exercises.length > 1 ? group.type : 'normal',
                rest: toNumberOrNull(group.rest),
                exercises: group.exercises.map(exercise => {
                    const unit: ExerciseUnit = unitOf(exercise);
                    return {
                        ...exercise,
                        base: withStaticRefs(exercise.base),
                        unit,
                        tempo: (exercise.tempo || '').trim(),
                        description: (exercise.description || '').trim(),
                        sets: exercise.sets.map(set => {
                            const quantity = set.quantity.trim().toUpperCase().replace(/FALLO$/, 'F');
                            return {...set, quantity, type: setTypeFor(quantity, unit), weight: toNumberOrNull(set.weight)};
                        }),
                    };
                }),
            })),
        };
    }),
});

/** "Duplicar": una rutina propia nueva con el mismo contenido y sin ninguno de los ids del original. */
export const duplicateRoutine = (routine: Routine): Routine => {
    const {_id, userId, baseId, ...rest} = toFormRoutine(routine);
    return {...rest, name: `Copia de ${routine.name}`, days: rest.days.map(duplicateDay)};
};

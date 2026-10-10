import {Training, TrainingDay, TrainingExercise} from "./training.interface";
import {routineExample} from "../routines/routine.examples";
import {exerciseExample, exerciseWithoutMediaExample} from "../exercises/exercise.examples";

/** Datos de ejemplo para stories y tests. */

const performed = (sets: [number | '', number | null][]) =>
    sets.map(([value, weight]) => ({quantity: '10', type: 'quantity' as const, value: value === '' ? '' : String(value), weight}));

export const trainingExercise = (
    id: string,
    base = exerciseExample,
    sets: [number | '', number | null][] = [['', null], ['', null], ['', null]],
    extra: Partial<TrainingExercise> = {},
): TrainingExercise => ({
    _id: id,
    base,
    unit: 'reps',
    sets: sets.map(() => ({quantity: '10', type: 'quantity'})),
    observations: [],
    nextSet: null,
    performedSets: performed(sets),
    ...extra,
});

const day = (id: string, exercises: TrainingExercise[], date: string | null = null): TrainingDay => ({
    _id: id,
    date,
    serieType: 'conventional',
    requiredEquipments: [],
    exerciseGroups: exercises.map((exercise, index) => ({_id: `${id}-g${index}`, type: 'normal', rest: 60, exercises: [exercise]})),
});

/**
 * Dos días por semana (la rutina de ejemplo tiene 2). Semana 1 completa,
 * semana 2 con el día 1 a medias y el día 2 sin empezar.
 */
export const trainingExample: Training = {
    _id: '6702a0000000000000000001',
    name: 'Hipertrofia Octubre 2026',
    routine: routineExample,
    updatedAt: '2026-10-05T10:00:00Z',
    days: [
        day('w1d1', [
            trainingExercise('w1d1-e1', exerciseExample, [[10, 50], [8, 55], [8, 55]], {nextSet: 'increase' as any}),
            trainingExercise('w1d1-e2', exerciseWithoutMediaExample, [[8, 0], [8, 0], [6, 0]]),
        ], '2026-09-28T10:00:00Z'),
        day('w1d2', [trainingExercise('w1d2-e1', exerciseWithoutMediaExample, [[10, 0], [10, 0]])], '2026-09-30T10:00:00Z'),
        day('w2d1', [
            trainingExercise('w2d1-e1', exerciseExample, [[10, 52.5], ['', null], ['', null]]),
            trainingExercise('w2d1-e2', exerciseWithoutMediaExample),
        ], '2026-10-05T10:00:00Z'),
        day('w2d2', [trainingExercise('w2d2-e1', exerciseWithoutMediaExample, [['', null], ['', null]])]),
    ],
};

import {Routine} from "./routine.interface";
import {exerciseExample, exercisesExample, exerciseWithoutMediaExample} from "../exercises/exercise.examples";

/** Datos de ejemplo para stories y tests. */

const set = (quantity: string, weight: number | null = null, type: 'quantity' | 'time' | 'failure' | 'min-max' = 'quantity') =>
    ({_id: `set-${Math.random()}`, quantity, weight, type});

export const routineExample: Routine = {
    _id: 'routine-1',
    userId: 'user-1',
    name: 'Hipertrofia AX1',
    goal: 'Hipertrofia',
    type: 'cyclical',
    description: '<p>Tres días rotativos. Subí la carga cuando completes todas las series.</p>',
    modalities: [],
    days: [
        {
            _id: 'day-1',
            description: '',
            serieType: 'conventional',
            requiredEquipments: [],
            exerciseGroups: [
                {
                    _id: 'group-1',
                    type: 'superset',
                    rest: 90,
                    exercises: [
                        {_id: 'ex-1', base: exerciseExample, unit: 'reps', tempo: '3-1-1-0', description: '', sets: [set('10', 40), set('8', 45), set('8', 45), set('6', 50)]},
                        {_id: 'ex-2', base: exercisesExample[2], unit: 'reps', tempo: '', description: 'Apretar 1 s al cerrar', sets: [set('10'), set('10'), set('10')]},
                    ],
                },
                {
                    _id: 'group-2',
                    type: 'normal',
                    rest: 60,
                    exercises: [
                        {_id: 'ex-3', base: exerciseWithoutMediaExample, unit: 'reps', tempo: '', description: '', sets: [set('8-12'), set('8-12'), set('10', null, 'failure')]},
                    ],
                },
            ],
        },
        {
            _id: 'day-2',
            description: '',
            serieType: 'rounds',
            roundsQuantity: 3,
            restBetweenExercises: 15,
            restBetweenRounds: 90,
            requiredEquipments: [],
            exerciseGroups: [
                {_id: 'group-3', type: 'normal', rest: null, exercises: [
                    {_id: 'ex-4', base: exercisesExample[3], unit: 'reps', tempo: '', description: '', sets: [set('12', 30), set('12', 30), set('12', 35)]},
                ]},
                {_id: 'group-4', type: 'normal', rest: null, exercises: [
                    {_id: 'ex-5', base: exerciseWithoutMediaExample, unit: 'seconds', tempo: '', description: '', sets: [set('40', null, 'time'), set('40', null, 'time'), set('40', null, 'time')]},
                ]},
            ],
        },
    ],
};

export const systemRoutineExample: Routine = {...routineExample, _id: 'routine-2', userId: null, name: 'Gym Cramer 1', goal: '', type: 'daily'};

export const routinesExample: Routine[] = [routineExample, systemRoutineExample];

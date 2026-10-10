import {Exercise} from "../exercise/exercise.interface";
import {Static} from "../static/static.interface";

export interface ExerciseSet {
    quantity: string;
    type: 'time' | 'quantity' | 'min-max' | 'failure'; //si el ejercicio es por cantidad de repeticiones o por tiempo en repeticiones
    weight?: number; // kg objetivo
}

export type ExerciseUnit = 'reps' | 'seconds' | 'minutes';

export interface RoutineExercise{
    base: Exercise;
    sets: ExerciseSet[];
    description?: string;
    unit?: ExerciseUnit;
    tempo?: string;
}

export interface ExerciseGroup {
    type: 'normal' | 'superset'
    exercises: RoutineExercise[];
    rest?: number //seconds
    // description?: string; tambien?
}

export interface RoutineDay {
    description: string;
    exerciseGroups: ExerciseGroup[];
    requiredEquipments: Static[];
    rest: {
        time: number;
        description: string;
    }
    serieType: 'conventional' | 'rounds';
    roundsQuantity?: number;
    restBetweenExercises?: number; //seconds
    restBetweenRounds?: number; //seconds
}

export interface Routine {
    _id?: string;
    userId?: string;
    baseId?: string;
    name: string;
    goal: string;
    type: 'daily' | 'cyclical'
    days: RoutineDay[]
}

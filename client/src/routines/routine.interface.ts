import {Static} from "../statics/static.interfaces";
import {Exercise} from "../exercises/exercise.interface";

export interface ExerciseSet {
    quantity: string; //array para que sea min,max quantity or time
    type: 'time' | 'quantity' | 'min-max' | 'failure'; //si el ejercicio es por cantidad de repeticiones o por tiempo en repeticiones
}

export interface RoutineExercise{
    _id?: string;
    base: Exercise;
    sets: ExerciseSet[];
    description?: string;
}

export interface ExerciseGroup {
    type: 'normal' | 'superset'
    exercises: RoutineExercise[];
    rest?: number //seconds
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
}

export interface Routine {
    _id?: string;
    name: string;
    goal: string;
    type: 'daily' | 'cyclical',
    description?: string;
    modalities: Static[];
    days: RoutineDay[]
}

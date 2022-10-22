import {Exercise} from "../exercise/exercise.interface";
import {Equipment} from "../equipment/equipment.interface";

export interface ExerciseSet {
    quantity: string; //array para que sea min,max quantity or time
    type: 'time' | 'quantity' | 'min-max' | 'failure'; //si el ejercicio es por cantidad de repeticiones o por tiempo en repeticiones
}

export interface RoutineExercise extends Exercise {
    exerciseId?: string;
    sets: ExerciseSet[]
}

export interface ExerciseGroup {
    type: 'normal' | 'superset'
    exercises: RoutineExercise[];
    rest?: number //seconds
}

export interface RoutineDay {
    description: string;
    exerciseGroups: ExerciseGroup[];
    equipment: Equipment[];
    rest: {
        time: number;
        description: string;
    }
    serieType: 'conventional' | 'rounds';
}

export interface Routine {
    name: string;
    goal: string;
    type: 'daily' | 'cyclical'
    days: RoutineDay
}

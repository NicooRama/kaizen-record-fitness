import { Exercise } from "../exercise/exercise.interface";
import { Static } from "../static/static.interface";
export interface ExerciseSet {
    quantity: string;
    type: 'time' | 'quantity' | 'min-max' | 'failure';
}
export interface RoutineExercise {
    base: Exercise;
    sets: ExerciseSet[];
    description?: string;
}
export interface ExerciseGroup {
    type: 'normal' | 'superset';
    exercises: RoutineExercise[];
    rest?: number;
}
export interface RoutineDay {
    description: string;
    exerciseGroups: ExerciseGroup[];
    requiredEquipments: Static[];
    rest: {
        time: number;
        description: string;
    };
    serieType: 'conventional' | 'rounds';
    roundsQuantity?: number;
}
export interface Routine {
    _id?: string;
    userId?: string;
    baseId?: string;
    name: string;
    goal: string;
    type: 'daily' | 'cyclical';
    days: RoutineDay[];
}

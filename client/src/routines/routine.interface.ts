import {Exercise} from "../exercises/exercise.interface";
import {Static} from "../statics/static.interface";

/** En qué se mide la cantidad de las series de un ejercicio. */
export type ExerciseUnit = 'reps' | 'seconds' | 'minutes';

/**
 * El tipo que entiende el resto del sistema (entrenamientos). Ya no se elige: se
 * deriva de la unidad y de lo que se escribió en la cantidad ("8-12", "F").
 */
export type SetType = 'time' | 'quantity' | 'min-max' | 'failure';

export interface ExerciseSet {
    _id?: string;
    /** "10", "8-12" (rango) o "F" / "10F" (al fallo). */
    quantity: string;
    type: SetType;
    /** Kg objetivo. */
    weight?: number | null;
}

export interface RoutineExercise {
    _id?: string;
    base: Exercise;
    sets: ExerciseSet[];
    /** La nota del ejercicio en la rutina ("Apretar 1 s al cerrar"). */
    description?: string;
    unit?: ExerciseUnit;
    tempo?: string;
}

export type ExerciseGroupType = 'normal' | 'superset';

export interface ExerciseGroup {
    _id?: string;
    type: ExerciseGroupType;
    exercises: RoutineExercise[];
    /** Segundos de descanso después del grupo (en una superserie, al terminarla). */
    rest?: number | null;
}

export type SerieType = 'conventional' | 'rounds';

export interface RoutineDay {
    _id?: string;
    description?: string;
    exerciseGroups: ExerciseGroup[];
    requiredEquipments: Static[];
    rest?: {
        time?: number | null;
        description?: string;
    };
    serieType: SerieType;
    roundsQuantity?: number;
    restBetweenExercises?: number | null;
    restBetweenRounds?: number | null;
}

export type RoutineType = 'daily' | 'cyclical';

export interface Routine {
    _id?: string;
    userId?: string | null;
    baseId?: string;
    name: string;
    goal: string;
    type: RoutineType;
    description?: string;
    modalities: Static[];
    days: RoutineDay[];
}

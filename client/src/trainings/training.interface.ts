import {Exercise} from "../exercises/exercise.interface";
import {ExerciseGroup, ExerciseSet, Routine, RoutineDay, RoutineExercise} from "../routines/routine.interface";

export type {ExerciseSet} from "../routines/routine.interface";

export interface PerformedSet extends ExerciseSet {
    /** Lo que se hizo: repeticiones, segundos o minutos según la unidad. El server lo guarda como texto. */
    value: string | number;
    /**
     * Kg levantados; 0 en un ejercicio sin carga. `null` si todavía no se cargó.
     * Las series de antes del rediseño pueden no tener el campo (`undefined`).
     */
    weight?: number | null;
    updatedAt?: string;
}

export enum NextSet {
    increase = 'increase',
    decrease = 'decrease',
    keep = 'keep',
}

export interface TrainingExercise extends RoutineExercise {
    /** La decisión para la próxima vez: subir, mantener o bajar el peso. */
    nextSet?: NextSet | null;
    observations: string[];
    performedSets: PerformedSet[];
    createdAt?: string;
    updatedAt?: string;
}

export interface TrainingExerciseGroup extends ExerciseGroup {
    exercises: TrainingExercise[];
}

export interface TrainingDay extends RoutineDay {
    /** Cuándo se registró. Los días anteriores al rediseño no la tienen. */
    date?: string | null;
    exerciseGroups: TrainingExerciseGroup[];
}

export interface Training {
    _id?: string;
    userId?: string;
    name: string;
    /** La copia de la rutina al crear el entrenamiento: las semanas nuevas se arman con ella. */
    routine: Routine;
    /** Todos los días en orden; cada semana son `routine.days.length` días seguidos. */
    days: TrainingDay[];
    startDate?: string;
    endDate?: string;
    createdAt?: string;
    updatedAt?: string;
}

/** Un registro del ejercicio en el historial (`GET /trainings/exercises/:id`). */
export interface TrainingExerciseRecord {
    _id: string;
    /** El entrenamiento al que pertenece; su id da la fecha cuando el registro no tiene una propia. */
    trainingId?: string;
    dayId?: string;
    /** El índice del día en el entrenamiento: el de la ruta para abrirlo. */
    dayIndex?: number;
    /** La fecha en que se registró el día. */
    dayDate?: string | null;
    nextSet?: NextSet | null;
    observations: string[];
    performedSets: PerformedSet[];
    sets: ExerciseSet[];
    unit?: RoutineExercise['unit'];
    createdAt?: string;
    updatedAt?: string;
}

export interface TrainingExerciseHistory {
    base: Exercise | null;
    exercises: TrainingExerciseRecord[];
}

export type {RoutineDay};

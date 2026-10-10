import {ExerciseGroup, ExerciseSet, Routine, RoutineDay, RoutineExercise} from "../routine/routine.interface";
import {Exercise} from "../exercise/exercise.interface";

export interface Training {
    _id: string;
    userId: string;
    name: string;
    startDate: Date;
    endDate: Date;
    routine: Routine;
    days: TrainingDay[];
}

export interface PerformedSet extends ExerciseSet {
    value: string;
    weight: number;
}

export enum NextSet {
    increase= 'increase',
    decrease='decrease',
    keep='keep'
}

export interface TrainingExercise extends RoutineExercise {
    nextSet?: NextSet,
    observations: string[];
    performedSets: PerformedSet[]
}

export interface TrainingExerciseGroup extends ExerciseGroup {
    exercises: TrainingExercise[];
}

export interface TrainingDay extends RoutineDay{
    date?: Date;
    exerciseGroups: TrainingExerciseGroup[];
}

export interface TrainingExerciseRecord {
    trainingId?: string;
    dayId?: string;
    dayDate?: Date | null;
    /** El índice del día en el entrenamiento: el de la ruta para abrirlo. */
    dayIndex?: number;
    nextSet?: NextSet,
    observations: string[];
    performedSets: PerformedSet[]
    sets: ExerciseSet[];
}

export interface TrainingExerciseHistory {
    base: Exercise;
    exercises: TrainingExerciseRecord[]
};

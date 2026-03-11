import {ExerciseGroup, ExerciseSet, Routine, RoutineDay, RoutineExercise} from "../routines/routine.interface";
import {Exercise} from "../exercises/exercise.interface";

export interface Training {
    _id: string;
    userId: string;
    name: string;
    startDate: Date;
    endDate: Date;
    routine: Routine;
    days: TrainingDay[][];
}

export interface PerformedSet extends ExerciseSet {
    value: number;
    weight: number;
    updatedAt?: Date;
}

export enum NextSet {
    increase= 'increase',
    decrease='decrease',
    keep='keep'
}

export interface TrainingExercise extends RoutineExercise {
    nextSet: NextSet,
    observations: string[];
    performedSets: PerformedSet[]
}

export interface TrainingExerciseGroup extends ExerciseGroup {
    _id?: string;
    exercises: TrainingExercise[];
}

export interface TrainingDay extends RoutineDay{
    _id?: string;
    date: Date;
    exerciseGroups: TrainingExerciseGroup[];
}

export interface TrainingExerciseRecord {
    _id: string;
    nextSet?: NextSet,
    observations: string[];
    performedSets: PerformedSet[]
    sets: ExerciseSet[];
    createdAt?: Date;
    updatedAt?: Date;
}

export interface TrainingExerciseHistory {
    base: Exercise;
    exercises: TrainingExerciseRecord[]
};

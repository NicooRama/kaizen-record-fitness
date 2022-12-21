import {ExerciseGroup, ExerciseSet, Routine, RoutineDay, RoutineExercise} from "../routines/routine.interface";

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
}

export interface TrainingExercise extends RoutineExercise {
    nextSet: 'increase' | 'decrease' | 'keep',
    observations: string[];
    performedSets: PerformedSet[]
}

export interface TrainingExerciseGroup extends ExerciseGroup {
    exercises: TrainingExercise[];
}

export interface TrainingDay extends RoutineDay{
    _id?: string;
    date: Date;
    exerciseGroups: TrainingExerciseGroup[];
}

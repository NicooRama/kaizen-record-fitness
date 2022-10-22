import {ExerciseSet, Routine, RoutineExercise} from "../routine/routine.interface";

export interface Training {
    name: string;
    startDate: Date;
    finishDate: Date;
    routine: Routine;
    description: string;
}

export interface PerformedSet extends ExerciseSet {
    weight: number;
}

export interface TrainingExercise extends RoutineExercise{
   nextSet: 'increase' | 'decrease' | 'keep',
   selfObservations: string[];
   performedSets: PerformedSet[]
}

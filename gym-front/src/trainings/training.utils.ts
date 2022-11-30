import {ExerciseGroup, RoutineDay, RoutineExercise} from "../routines/routine.interface";
import {TrainingDay} from "./training.interface";

export const createTrainingDays = (routineDay: RoutineDay[]) => {
    return routineDay.map(createTrainingDay);
}

export const createTrainingDay = (routineDay: RoutineDay): TrainingDay => {
    const day = JSON.parse(JSON.stringify(routineDay));
    day.exerciseGroups = day.exerciseGroups.map((exerciseGroup: ExerciseGroup) => (
        {
            date: null,
            ...exerciseGroup,
            exercises: exerciseGroup.exercises.map((exercise: RoutineExercise) => ({
                ...exercise,
                nextSet: null,
                observations: [],
                performedSets: exercise.sets.map((set) => ({
                    ...set,
                    value: ''
                }))
            }))
        }
    ));
    return day;
}

export enum NextSet {
    increase = 'increase',
    decrease = 'decrease',
    keep = 'keep'
}

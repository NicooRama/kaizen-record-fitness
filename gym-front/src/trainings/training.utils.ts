import {ExerciseGroup, RoutineDay, RoutineExercise} from "../routines/routine.interface";
import {PerformedSet, Training, TrainingDay, TrainingExercise, TrainingExerciseGroup} from "./training.interface";
import {Exercise} from "../exercises/exercise.interface";

export const splitDaysInWeeks = (training: Training) => {
    const totalDays = training?.routine?.days.length;
    const weeks = [];

    if(totalDays === 0) return [];

    const weekSize = totalDays;
    for (let i = 0; i < training.days.length; i += weekSize) {
        const week = training.days.slice(i, i + weekSize);
        weeks.push(week)
    }

    return weeks;
}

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
    return {
        ...day,
        _id: undefined,
    };
}

export const createPerformedSet = (example: PerformedSet) => {
    return {
        ...example,
        value: '',
        weight: '',
    };
}

export const getPreviousDays = (days: TrainingDay[], actualDay: TrainingDay) => {
    const index = days.findIndex(day => day._id === actualDay._id);
    if(index < 1) {
        return [];
    }
    return days.slice(0, index);
}

export const getPreviousExercise = (previousDays: TrainingDay[], exercise: TrainingExercise): TrainingExercise | undefined => {
    const exercises = getExercisesFromDays(previousDays);
    const prevExercise = exercises.reverse().find((foundExercise: TrainingExercise) => isRelatedExercise(exercise.base, foundExercise.base));
    return prevExercise;
};

export const isRelatedExercise = (exercise: Exercise, matchExercise: Exercise) => {
    return exercise._id === matchExercise._id
        || !!exercise.baseId && exercise.baseId === matchExercise._id
        || !!exercise.baseId && exercise.baseId === matchExercise.baseId
}

const getExercisesFromDays = (trainingDays: TrainingDay[]) => {
    const exercises = trainingDays.map((trainingDay) => trainingDay.exerciseGroups)
        .flat()
        .map(exerciseGroup => exerciseGroup.exercises)
        .flat();
    return exercises;
}

export enum NextSet {
    increase = 'increase',
    decrease = 'decrease',
    keep = 'keep'
}

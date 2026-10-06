import {ExerciseGroup, ExerciseSet, RoutineDay, RoutineExercise} from "../routines/routine.interface";
import {PerformedSet, Training, TrainingDay, TrainingExercise, TrainingExerciseRecord} from "./training.interface";
import {Exercise} from "../exercises/exercise.interface";
import {SetType} from "../routines/routine.utils";

export const splitDaysInWeeks = (training: Training) => {
    const totalDays = training?.routine?.days.length;
    const weeks: any = [];

    if (totalDays === 0) return [];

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
    if (index < 1) {
        return [];
    }
    return days.slice(0, index);
}

export const getPreviousExercises = (previousDays: TrainingDay[], exercise: TrainingExercise): TrainingExercise[] => {
    const exercises = getExercisesFromDays(previousDays);
    return exercises.filter((foundExercise: TrainingExercise) => isRelatedExercise(exercise.base, foundExercise.base));
}

export const getPreviousExercise = (previousDays: TrainingDay[], exercise: TrainingExercise): TrainingExercise | undefined => {
    const exercises = getPreviousExercises(previousDays, exercise);
    return exercises.length > 0 ? exercises.pop() : undefined;
};

export const getPreviousObservations = (relatedExercises: TrainingExercise[]): string[] => {
    return relatedExercises.map((relatedExercise) => relatedExercise.observations).flat();

}

export const isRelatedExercise = (exercise: Exercise, matchExercise: Exercise) => {
    return exercise._id === matchExercise._id
        || (!!exercise.baseId && exercise.baseId === matchExercise._id)
        || (!!exercise.baseId && exercise.baseId === matchExercise.baseId)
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

const getMaxPerformedSet = (performedSets: PerformedSet[], key: 'weight' | 'value') => {
    return performedSets.reduce((maxSet: PerformedSet | undefined, currentSet: PerformedSet) => {
        if(!currentSet[key]) { return maxSet;}
        if (!maxSet || currentSet[key] > maxSet[key]) {
            return currentSet;
        } else {
            return maxSet;
        }
    }, undefined);
}

export const exerciseRecordsToPerformedSets = (exercises: TrainingExerciseRecord[]): PerformedSet[] => {
    return exercises.map(exercise => exercise.performedSets.map(set => ({...set, updatedAt: exercise.updatedAt}))).flat();
}

export const getPerformedSetMaxValueTitle = (performedSet: PerformedSet) => {
    if(performedSet.type === 'time') {
        return 'Máximos segundos históricos'
    }
    return 'Máximas repeticiones históricas'
}

export const getPerformedSetMaxWeight = (performedSets: PerformedSet[]) => {
    return getMaxPerformedSet(performedSets, 'weight')
}

export const getPerformedSetMaxValue = (performedSets: PerformedSet[]) => {
    return getMaxPerformedSet(performedSets, 'value')
}

export const isPerformedSetEmpty = (performedSet: PerformedSet) => {
    return !performedSet.value && !performedSet.weight;
}

export const isPerformedSetCompleted = (performedSet?: PerformedSet) => {
    return performedSet && (performedSet.value || performedSet.weight) && performedSet.value > 0;
}

export const arePerformedSetsEmpty = (performedSets: PerformedSet[]) => {
    return performedSets.every(isPerformedSetEmpty);
};

export const completedPerformedSetsQuantity = (performedSets: PerformedSet[]) => {
    return performedSets.filter(isPerformedSetCompleted).length;
};

export const getTotalExercisesQuantity = (days: TrainingDay[]): number => {
    return days.map(d => d.exerciseGroups).flat().reduce((total, group) => {
        return total + group.exercises.length;
    }, 0);
}

export const getCompletedExercisesQuantity = (days: TrainingDay[]): number => {
    return days.map(d => d.exerciseGroups).flat().reduce((total, group) => {
        return total + group.exercises.filter(e =>
            e.performedSets.length >= 1
            && e.performedSets.every(set => !isPerformedSetEmpty(set))
        ).length;
    }, 0);
}

const displaySetMap = {
    time: 'secs',
    quantity: 'reps',
    'min-max': 'min-max',
    'failure': 'failure'
}

export const displaySet = (set: ExerciseSet)=> {
    return displaySetMap[set.type] ?? '';
}

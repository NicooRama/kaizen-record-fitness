import {Exercise} from "./exercise.interface";
import {
    PerformedSet,
    TrainingDay,
    TrainingExerciseGroup,
    TrainingExerciseRecord
} from "../trainings/training.interface";

export const hasImage = ({images}: Exercise) => images && images.length > 0 && (images[0].storedUrl || images[0].url)

export const hasMedia = ({images, videos}: Exercise) => images?.length > 0 || videos?.length > 0;

export const getHighestWeightSet = (exercises: TrainingExerciseRecord[]): PerformedSet | null => {
    return exercises.reduce((highest: PerformedSet | null, current) => {
        const currentMaxSet = current.performedSets.reduce((maxSet: PerformedSet | null, set: PerformedSet) =>
            set.weight > (maxSet?.weight ?? 0) ? set : maxSet, null);
        return (currentMaxSet?.weight ?? 0) > (highest?.weight ?? 0) ? currentMaxSet : highest;
    }, null);
};

export const getHighestValueSet = (exercises: TrainingExerciseRecord[]): PerformedSet | null => {
    return exercises.reduce((highest: PerformedSet | null, current) => {
        const currentMaxSet = current.performedSets.reduce((maxSet: PerformedSet | null, set: PerformedSet) =>
            set.value > (maxSet?.value ?? 0) ? set : maxSet, null);
        return (currentMaxSet?.value ?? 0) > (highest?.value ?? 0) ? currentMaxSet : highest;
    }, null);
};

export const getExerciseGroupsNames = (day: TrainingDay): string => {
    return [...new Set(
        day.exerciseGroups.map(exerciseGroup => exerciseGroup.exercises).flat().map(
            trainingExercise => trainingExercise.base?.group?.name
        ).filter(n => !!n)
    )].join(', ').replace(/,(?!.*,)/gmi, ' y');
}

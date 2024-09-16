export const getNames = (baseName: string, exerciseIndex: number) => {
    const exerciseName = `${baseName}.exercises.${exerciseIndex}`;
    const performedSetsName = `${exerciseName}.performedSets`;
    const nextSetName = `${exerciseName}.nextSet`;
    const observationsName = `${exerciseName}.observations`;

    return {
        exerciseName,
        performedSetsName,
        nextSetName,
        observationsName
    }
}

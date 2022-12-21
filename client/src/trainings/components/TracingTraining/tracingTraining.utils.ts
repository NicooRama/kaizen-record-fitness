export const getNames = (baseName: string, exerciseIndex: number) => {
    const exerciseName = `${baseName}.exercises.${exerciseIndex}`;
    const performedSetsName = `${exerciseName}.performedSets`;
    const nextSetName = `${exerciseName}.nextSet`;

    return {
        exerciseName,
        performedSetsName,
        nextSetName,
    }
}

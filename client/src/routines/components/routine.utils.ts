import { Exercise } from "../../exercises/exercise.interface"

export const createDay = () => (
    {
        description: '',
        exerciseGroups: [],
        requiredEquipments: [],
        rest: {
            time: null,
            description: '',
        },
        serieType: 'conventional',
    }
)

export const createSet = () => (
    {quantity: '', type: 'quantity'}
);

export const createRoutineExercise = (exercise: Exercise, setsCount = 4) => {
    const sets: any[] = [];
    for(let i=0; i<setsCount; i++) {
        sets.push(createSet())
    }

    return {
        base: exercise,
        sets,
        description: ''
    }
}

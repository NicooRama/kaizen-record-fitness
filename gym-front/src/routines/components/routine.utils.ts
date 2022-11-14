import { Exercise } from "../../exercises/exercise.interface"

export const createDay = () => (
    {
        description: '',
        exerciseGroups: [],
        requiredEquipments: [],
        rest: {
            time: '',
            description: '',
        },
        serieType: 'conventional',
    }
)

export const createSet = () => (
    {quantity: '', type: 'quantity'}
);

export const createRoutineExercise = (exercise: Exercise) => (
    {
        base: exercise,
        sets: [
            createSet(),
            createSet(),
            createSet(),
            createSet(),
        ],
        description: ''
    }
)

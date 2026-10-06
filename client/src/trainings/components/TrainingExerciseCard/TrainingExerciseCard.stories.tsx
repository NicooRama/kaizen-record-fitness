import type {Meta, StoryObj} from '@storybook/react';
import {TrainingExerciseCard} from './TrainingExerciseCard';
import {Exercise} from '../../../exercises/exercise.interface';
import {TrainingExercise, NextSet} from '../../training.interface';

const meta: Meta<typeof TrainingExerciseCard> = {
    title: 'Trainings/TrainingExerciseCard',
    component: TrainingExerciseCard,
    parameters: {
        layout: 'centered',
    },
    decorators: [(Story) => <div style={{width: 350}}>
        <Story/>
    </div>],
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockExerciseBase: Exercise = {
    _id: 'base-1',
    name: 'Bench Press',
    group: {
        _id: 'group-1',
        name: 'Pecho',
        type: {_id: 'type-1', name: 'Muscular'} as any
    },
    mainMuscle: {
        _id: 'muscle-1',
        name: 'Pectoral',
        type: {_id: 'type-1', name: 'Muscular'} as any
    },
    secondaryMuscles: [],
    images: [{
        url: 'https://images.unsplash.com/photo-1534368959876-26bf04f2c947?w=600',
        storedUrl: 'http://localhost:9614/storage/public/Fitness/Exercises/639b7760e7d8c04144df5a7d-0.jpg',
    }],
    description: 'Press de banca con barra',
    observations: [],
    videos: [],
    plans: [],
    action: {
        _id: 'action-1',
        name: 'Empujar',
        type: {_id: 'type-1', name: 'Acción'} as any
    },
    requiredEquipments: [],
    modalities: [],
    tags: [],
    howTo: {shouldDo: [], shouldNotDo: []},
    steps: []
};

const createExercise = (overrides: Partial<typeof mockExerciseBase> = {}): Exercise => ({
    ...mockExerciseBase,
    ...overrides,
});

// --- Not Started ---

const notStartedExercise: TrainingExercise = {
    _id: 'ex-1',
    base: createExercise(),
    sets: [
        {quantity: '10', type: 'quantity'},
        {quantity: '10', type: 'quantity'},
        {quantity: '10', type: 'quantity'},
        {quantity: '8', type: 'quantity'},
    ],
    performedSets: [],
    nextSet: NextSet.keep,
    observations: [],
};

const mockPrevExercise: TrainingExercise = {
    _id: 'prev-1',
    base: mockExerciseBase,
    sets: [
        {quantity: '10', type: 'quantity'},
        {quantity: '10', type: 'quantity'},
        {quantity: '10', type: 'quantity'},
        {quantity: '8', type: 'quantity'},
    ],
    performedSets: [
        {value: 10, weight: 60, quantity: '10', type: 'quantity'},
        {value: 10, weight: 60, quantity: '10', type: 'quantity'},
        {value: 8, weight: 55, quantity: '10', type: 'quantity'},
        {value: 8, weight: 55, quantity: '8', type: 'quantity'},
    ],
    nextSet: NextSet.keep,
    observations: [],
};

export const NotStarted: Story = {
    args: {
        exercise: notStartedExercise,
        prevExercise: mockPrevExercise,
        rest: 90,
    },
};

// --- Partially Completed ---

const partiallyCompletedExercise: TrainingExercise = {
    _id: 'ex-2',
    base: createExercise({
        name: 'Incline Dumbbell Press',
        group: {...mockExerciseBase.group!, name: 'Pecho'},
    }),
    sets: [
        {quantity: '12', type: 'quantity'},
        {quantity: '12', type: 'quantity'},
        {quantity: '10', type: 'quantity'},
        {quantity: '10', type: 'quantity'},
    ],
    performedSets: [
        {value: 12, weight: 30, quantity: '12', type: 'quantity'},
        {value: 12, weight: 30, quantity: '12', type: 'quantity'},
        {value: 0, weight: 0, quantity: '10', type: 'quantity'},
        {value: 0, weight: 0, quantity: '10', type: 'quantity'},
    ],
    nextSet: NextSet.increase,
    observations: [],
};

export const PartiallyCompleted: Story = {
    args: {
        exercise: partiallyCompletedExercise,
        prevExercise: mockPrevExercise,
        rest: 60,
    },
};


export const Desktop: Story = {
    args: {
        exercise: partiallyCompletedExercise,
        prevExercise: mockPrevExercise,
        rest: 60,
    },
    parameters: {
        layout: 'normal',
    },
    decorators: [(Story) => <div style={{width: 768, margin: 12}}>
        <Story/>
    </div>],
};

// --- Fully Completed ---

const fullyCompletedExercise: TrainingExercise = {
    _id: 'ex-3',
    base: createExercise({
        name: 'Back Squat',
        group: {...mockExerciseBase.group!, name: 'Piernas'},
        mainMuscle: {...mockExerciseBase.mainMuscle!, name: 'Cuádriceps'},
    }),
    sets: [
        {quantity: '5', type: 'quantity'},
        {quantity: '5', type: 'quantity'},
        {quantity: '5', type: 'quantity'},
    ],
    performedSets: [
        {value: 5, weight: 100, quantity: '5', type: 'quantity'},
        {value: 5, weight: 100, quantity: '5', type: 'quantity'},
        {value: 5, weight: 95, quantity: '5', type: 'quantity'},
    ],
    nextSet: NextSet.increase,
    observations: ['Buena forma en todas las series'],
};

export const FullyCompleted: Story = {
    args: {
        exercise: fullyCompletedExercise,
        rest: 120,
    },
};

// --- No Image ---

const noImageExercise: TrainingExercise = {
    _id: 'ex-4',
    base: createExercise({
        name: 'Lateral Raises',
        group: {...mockExerciseBase.group!, name: 'Hombros'},
        images: [],
    }),
    sets: [
        {quantity: '15', type: 'quantity'},
        {quantity: '15', type: 'quantity'},
        {quantity: '12', type: 'quantity'},
    ],
    performedSets: [],
    nextSet: NextSet.keep,
    observations: [],
};

export const NoImage: Story = {
    args: {
        exercise: noImageExercise,
        rest: 60,
    },
};

// --- No Rest ---

const noRestExercise: TrainingExercise = {
    _id: 'ex-5',
    base: createExercise({
        name: 'Tricep Pushdowns',
        group: {...mockExerciseBase.group!, name: 'Tríceps'},
    }),
    sets: [
        {quantity: '12', type: 'quantity'},
        {quantity: '12', type: 'quantity'},
        {quantity: '10', type: 'quantity'},
    ],
    performedSets: [],
    nextSet: NextSet.keep,
    observations: [],
};

export const NoRest: Story = {
    args: {
        exercise: noRestExercise,
    },
};

// --- Long Name ---

const longNameExercise: TrainingExercise = {
    _id: 'ex-6',
    base: createExercise({
        name: 'Single Arm Incline Dumbbell Hammer Curl With Pause At The Top',
        group: {...mockExerciseBase.group!, name: 'Bíceps / Antebrazo'},
    }),
    sets: [
        {quantity: '12', type: 'quantity'},
        {quantity: '12', type: 'quantity'},
        {quantity: '10', type: 'quantity'},
    ],
    performedSets: [],
    nextSet: NextSet.keep,
    observations: [],
};

export const LongName: Story = {
    args: {
        exercise: longNameExercise,
        prevExercise: mockPrevExercise,
        rest: 60,
    },
};

// --- Superset ---

export const Superset: Story = {
    args: {
        exercise: notStartedExercise,
        prevExercise: mockPrevExercise,
        rest: 90,
        superset: 'A',
    },
};

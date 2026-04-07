import type {Meta, StoryObj} from '@storybook/react';
import {ExerciseImageHeader} from './ExerciseImageHeader';
import {Exercise} from '../../../exercises/exercise.interface';

const meta: Meta<typeof ExerciseImageHeader> = {
    title: 'Trainings/ExerciseImageHeader',
    component: ExerciseImageHeader,
    parameters: {},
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
        storedUrl: '',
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

export const WithImage: Story = {
    args: {
        exercise: mockExerciseBase,
    },
};

export const NoImage: Story = {
    args: {
        exercise: {
            ...mockExerciseBase,
            name: 'Lateral Raises',
            images: [],
        },
    },
};

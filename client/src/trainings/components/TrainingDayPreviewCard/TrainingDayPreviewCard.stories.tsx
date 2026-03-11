import type { Meta, StoryObj } from '@storybook/react';
import { TrainingDayPreviewCard } from './TrainingDayPreviewCard';
import { TrainingDay } from '../../training.interface';
import { Exercise } from '../../../exercises/exercise.interface';

const meta: Meta<typeof TrainingDayPreviewCard> = {
    title: 'Trainings/TrainingDayPreviewCard',
    component: TrainingDayPreviewCard,
    parameters: {},
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockExerciseBase: Exercise = {
    _id: 'base-1',
    name: 'Ejercicio Base',
    group: {
        _id: 'group-1',
        name: 'Pecho',
        type: { _id: 'type-1', name: 'Muscular' } as any
    },
    mainMuscle: {
        _id: 'muscle-1',
        name: 'Pectoral',
        type: { _id: 'type-1', name: 'Muscular' } as any
    },
    secondaryMuscles: [],
    images: [],
    description: 'Descripción del ejercicio',
    observations: [],
    videos: [],
    plans: [],
    action: {
        _id: 'action-1',
        name: 'Empujar',
        type: { _id: 'type-1', name: 'Acción' } as any
    },
    requiredEquipments: [],
    modalities: [],
    tags: [],
    howTo: {
        shouldDo: [],
        shouldNotDo: []
    },
    steps: []
};

const mockTrainingDayCompleted: TrainingDay = {
    _id: '1',
    date: new Date('2023-12-08'),
    description: '',
    requiredEquipments: [],
    rest: {
        time: 60,
        description: 'Descanso entre series'
    },
    serieType: 'conventional',
    exerciseGroups: [
        {
            type: 'normal',
            exercises: [
                {
                    _id: '1',
                    base: {
                        ...mockExerciseBase,
                        _id: 'base-1',
                        name: 'Press de Banca',
                        group: { ...mockExerciseBase.group!, name: 'Pecho' }
                    },
                    performedSets: [
                        { value: 10, weight: 50, updatedAt: new Date(), quantity: '10', type: 'quantity' as const }
                    ],
                    nextSet: 'keep' as any,
                    observations: [],
                    sets: []
                },
                {
                    _id: '2',
                    base: {
                        ...mockExerciseBase,
                        _id: 'base-2',
                        name: 'Press Inclinado',
                        group: { ...mockExerciseBase.group!, name: 'Pecho' }
                    },
                    performedSets: [
                        { value: 8, weight: 45, updatedAt: new Date(), quantity: '8', type: 'quantity' as const }
                    ],
                    nextSet: 'increase' as any,
                    observations: [],
                    sets: []
                }
            ]
        }
    ]
};

const mockTrainingDayPartiallyCompleted: TrainingDay = {
    _id: '2',
    date: new Date('2023-12-10'),
    description: '',
    requiredEquipments: [],
    rest: {
        time: 60,
        description: 'Descanso entre series'
    },
    serieType: 'conventional',
    exerciseGroups: [
        {
            type: 'normal',
            exercises: [
                {
                    _id: '3',
                    base: {
                        ...mockExerciseBase,
                        _id: 'base-3',
                        name: 'Sentadilla',
                        group: { ...mockExerciseBase.group!, name: 'Piernas' }
                    },
                    performedSets: [
                        { value: 12, weight: 80, updatedAt: new Date(), quantity: '12', type: 'quantity' as const }
                    ],
                    nextSet: 'keep' as any,
                    observations: [],
                    sets: []
                },
                {
                    _id: '4',
                    base: {
                        ...mockExerciseBase,
                        _id: 'base-4',
                        name: 'Peso Muerto',
                        group: { ...mockExerciseBase.group!, name: 'Espalda' }
                    },
                    performedSets: [],
                    nextSet: 'increase' as any,
                    observations: [],
                    sets: []
                }
            ]
        }
    ]
};

const mockTrainingDayNotStarted: TrainingDay = {
    _id: '3',
    date: new Date('2023-12-12'),
    description: '',
    requiredEquipments: [],
    rest: {
        time: 60,
        description: 'Descanso entre series'
    },
    serieType: 'conventional',
    exerciseGroups: [
        {
            type: 'normal',
            exercises: [
                {
                    _id: '5',
                    base: {
                        ...mockExerciseBase,
                        _id: 'base-5',
                        name: 'Curl de Bíceps',
                        group: { ...mockExerciseBase.group!, name: 'Brazos' }
                    },
                    performedSets: [],
                    nextSet: 'keep' as any,
                    observations: [],
                    sets: []
                },
                {
                    _id: '6',
                    base: {
                        ...mockExerciseBase,
                        _id: 'base-6',
                        name: 'Tríceps en polea',
                        group: { ...mockExerciseBase.group!, name: 'Brazos' }
                    },
                    performedSets: [],
                    nextSet: 'increase' as any,
                    observations: [],
                    sets: []
                }
            ]
        }
    ]
};

const mockTrainingDayMultipleGroups: TrainingDay = {
    _id: '4',
    date: new Date('2023-12-14'),
    description: '',
    requiredEquipments: [],
    rest: {
        time: 60,
        description: 'Descanso entre series'
    },
    serieType: 'conventional',
    exerciseGroups: [
        {
            type: 'normal',
            exercises: [
                {
                    _id: '7',
                    base: {
                        ...mockExerciseBase,
                        _id: 'base-7',
                        name: 'Press de Banca',
                        group: { ...mockExerciseBase.group!, name: 'Pecho' }
                    },
                    performedSets: [
                        { value: 10, weight: 50, updatedAt: new Date(), quantity: '10', type: 'quantity' as const }
                    ],
                    nextSet: 'keep' as any,
                    observations: [],
                    sets: []
                }
            ]
        },
        {
            type: 'normal',
            exercises: [
                {
                    _id: '8',
                    base: {
                        ...mockExerciseBase,
                        _id: 'base-8',
                        name: 'Sentadilla',
                        group: { ...mockExerciseBase.group!, name: 'Piernas' }
                    },
                    performedSets: [
                        { value: 12, weight: 80, updatedAt: new Date(), quantity: '12', type: 'quantity' as const }
                    ],
                    nextSet: 'keep' as any,
                    observations: [],
                    sets: []
                }
            ]
        },
        {
            type: 'normal',
            exercises: [
                {
                    _id: '9',
                    base: {
                        ...mockExerciseBase,
                        _id: 'base-9',
                        name: 'Curl de Bíceps',
                        group: { ...mockExerciseBase.group!, name: 'Brazos' }
                    },
                    performedSets: [
                        { value: 8, weight: 60, updatedAt: new Date(), quantity: '8', type: 'quantity' as const }
                    ],
                    nextSet: 'keep' as any,
                    observations: [],
                    sets: []
                }
            ]
        }
    ]
};

export const Completed: Story = {
    args: {
        day: mockTrainingDayCompleted,
        number: 1
    },
};

export const PartiallyCompleted: Story = {
    args: {
        day: mockTrainingDayPartiallyCompleted,
        number: 2
    },
};

export const NotStarted: Story = {
    args: {
        day: mockTrainingDayNotStarted,
        number: 3
    },
};

export const MultipleGroups: Story = {
    args: {
        day: mockTrainingDayMultipleGroups,
        number: 4
    },
};

import type { Meta, StoryObj } from '@storybook/react';
import { TrainingWeekHeader } from './TrainingWeekHeader';
import { TrainingDay } from '../../training.interface';
import { Exercise } from '../../../exercises/exercise.interface';

const meta: Meta<typeof TrainingWeekHeader> = {
    title: 'Trainings/TrainingWeekHeader',
    component: TrainingWeekHeader,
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

const mockTrainingDay1: TrainingDay = {
    _id: '1',
    date: new Date('2023-12-04'),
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
                }
            ]
        }
    ]
};

const mockTrainingDay2: TrainingDay = {
    _id: '2',
    date: new Date('2023-12-06'),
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
                    _id: '2',
                    base: {
                        ...mockExerciseBase,
                        _id: 'base-2',
                        name: 'Sentadilla',
                        group: { ...mockExerciseBase.group!, name: 'Piernas' }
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

const mockTrainingDay3: TrainingDay = {
    _id: '3',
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
                    _id: '3',
                    base: {
                        ...mockExerciseBase,
                        _id: 'base-3',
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

export const PartiallyCompleted: Story = {
    args: {
        days: [mockTrainingDay1, mockTrainingDay2, mockTrainingDay3],
        number: 1
    },
};

export const FullyCompleted: Story = {
    args: {
        days: [
            {
                ...mockTrainingDay1,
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
                            }
                        ]
                    }
                ]
            },
            {
                ...mockTrainingDay2,
                exerciseGroups: [
                    {
                        type: 'normal',
                        exercises: [
                            {
                                _id: '2',
                                base: {
                                    ...mockExerciseBase,
                                    _id: 'base-2',
                                    name: 'Sentadilla',
                                    group: { ...mockExerciseBase.group!, name: 'Piernas' }
                                },
                                performedSets: [
                                    { value: 12, weight: 80, updatedAt: new Date(), quantity: '12', type: 'quantity' as const }
                                ],
                                nextSet: 'increase' as any,
                                observations: [],
                                sets: []
                            }
                        ]
                    }
                ]
            },
            {
                ...mockTrainingDay3,
                exerciseGroups: [
                    {
                        type: 'normal',
                        exercises: [
                            {
                                _id: '3',
                                base: {
                                    ...mockExerciseBase,
                                    _id: 'base-3',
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
            }
        ],
        number: 2
    },
};

export const NotStarted: Story = {
    args: {
        days: [
            {
                ...mockTrainingDay1,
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
                                performedSets: [],
                                nextSet: 'keep' as any,
                                observations: [],
                                sets: []
                            }
                        ]
                    }
                ]
            },
            {
                ...mockTrainingDay2,
                exerciseGroups: [
                    {
                        type: 'normal',
                        exercises: [
                            {
                                _id: '2',
                                base: {
                                    ...mockExerciseBase,
                                    _id: 'base-2',
                                    name: 'Sentadilla',
                                    group: { ...mockExerciseBase.group!, name: 'Piernas' }
                                },
                                performedSets: [],
                                nextSet: 'increase' as any,
                                observations: [],
                                sets: []
                            }
                        ]
                    }
                ]
            },
            {
                ...mockTrainingDay3,
                exerciseGroups: [
                    {
                        type: 'normal',
                        exercises: [
                            {
                                _id: '3',
                                base: {
                                    ...mockExerciseBase,
                                    _id: 'base-3',
                                    name: 'Curl de Bíceps',
                                    group: { ...mockExerciseBase.group!, name: 'Brazos' }
                                },
                                performedSets: [],
                                nextSet: 'keep' as any,
                                observations: [],
                                sets: []
                            }
                        ]
                    }
                ]
            }
        ],
        number: 3
    },
};

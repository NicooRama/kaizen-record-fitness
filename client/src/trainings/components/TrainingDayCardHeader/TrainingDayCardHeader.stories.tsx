import type {Meta, StoryObj} from '@storybook/react';
import {TrainingDayCardHeader} from './TrainingDayCardHeader';
import {TrainingDay} from '../../training.interface';
import {Exercise} from "../../../exercises/exercise.interface";

const meta: Meta<typeof TrainingDayCardHeader> = {
    title: 'Trainings/TrainingDayCardHeader',
    component: TrainingDayCardHeader,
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
        type: {_id: 'type-1', name: 'Muscular'} as any
    },
    mainMuscle: {
        _id: 'muscle-1',
        name: 'Pectoral',
        type: {_id: 'type-1', name: 'Muscular'} as any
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
        type: {_id: 'type-1', name: 'Acción'} as any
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

const mockTrainingDay: TrainingDay = {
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
                        group: {...mockExerciseBase.group!, name: 'Pecho'}
                    },
                    performedSets: [
                        {value: 10, weight: 50, updatedAt: new Date(), quantity: '10', type: 'quantity' as const}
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
                        group: {...mockExerciseBase.group!, name: 'Pecho'}
                    },
                    performedSets: [],
                    nextSet: 'increase' as any,
                    observations: [],
                    sets: []
                }
            ]
        },
        {
            type: 'normal',
            exercises: [
                {
                    _id: '3',
                    base: {
                        ...mockExerciseBase,
                        _id: 'base-3',
                        name: 'Curl de Bíceps',
                        group: {...mockExerciseBase.group!, name: 'Brazos'}
                    },
                    performedSets: [
                        {value: 8, weight: 60, updatedAt: new Date(), quantity: '8', type: 'quantity' as const}
                    ],
                    nextSet: 'keep' as any,
                    observations: [],
                    sets: [],
                }
            ]
        }
    ]
};

export const Completed: Story = {
    args: {
        day: {
            ...mockTrainingDay,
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
                                group: {...mockExerciseBase.group!, name: 'Pecho'}
                            },
                            performedSets: [
                                {
                                    value: 10,
                                    weight: 50,
                                    updatedAt: new Date(),
                                    quantity: '10',
                                    type: 'quantity' as const
                                }
                            ],
                            nextSet: 'keep' as any,
                            observations: [],
                            sets: []
                        }
                    ]
                }
            ]
        },
        number: 1
    },
};

export const PartiallyCompleted: Story = {
    args: {
        day: mockTrainingDay,
        number: 2
    },
};

export const NotCompleted: Story = {
    args: {
        day: {
            ...mockTrainingDay,
            exerciseGroups: [
                {
                    type: 'normal',
                    exercises: [
                        {
                            _id: '1',
                            base: {
                                ...mockExerciseBase,
                                _id: 'base-1',
                                name: 'Sentadilla',
                                group: {...mockExerciseBase.group!, name: 'Piernas'}
                            },
                            performedSets: [],
                            nextSet: 'keep' as any,
                            observations: [],
                            sets: []
                        },
                        {
                            _id: '2',
                            base: {
                                ...mockExerciseBase,
                                _id: 'base-2',
                                name: 'Peso Muerto',
                                group: {...mockExerciseBase.group!, name: 'Espalda'}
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
        number: 3
    },
};

export const ThreeDifferentGroups: Story = {
    args: {
        day: {
            ...mockTrainingDay,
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
                                group: {...mockExerciseBase.group!, name: 'Pecho'}
                            },
                            performedSets: [
                                {
                                    value: 10,
                                    weight: 50,
                                    updatedAt: new Date(),
                                    quantity: '10',
                                    type: 'quantity' as const
                                }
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
                            _id: '2',
                            base: {
                                ...mockExerciseBase,
                                _id: 'base-2',
                                name: 'Sentadilla',
                                group: {...mockExerciseBase.group!, name: 'Piernas'}
                            },
                            performedSets: [
                                {value: 8, weight: 60, updatedAt: new Date(), quantity: '8', type: 'quantity' as const}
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
                            _id: '3',
                            base: {
                                ...mockExerciseBase,
                                _id: 'base-3',
                                name: 'Curl de Bíceps',
                                group: {...mockExerciseBase.group!, name: 'Brazos'}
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
        number: 4
    },
};

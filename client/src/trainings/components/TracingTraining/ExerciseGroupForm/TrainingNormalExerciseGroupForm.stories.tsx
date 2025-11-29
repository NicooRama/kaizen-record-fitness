import type { Meta, StoryObj } from '@storybook/react';
import { TrainingNormalExerciseGroupForm } from './TrainingNormalExerciseGroupForm';
import { TrainingExerciseGroup, TrainingDay, NextSet } from '../../../training.interface';
import { Exercise } from '../../../../exercises/exercise.interface';
import { Formik } from 'formik';
import { BrowserRouter } from 'react-router-dom';

// Mock exercise data
const mockBaseExercise: Exercise = {
    _id: '1',
    name: 'Push-ups',
    description: 'A basic bodyweight exercise that targets the chest, shoulders, and triceps.',
    group: {
        _id: 'group1',
        name: 'Upper Body'
    },
    mainMuscle: {
        _id: 'muscle1',
        name: 'Pectorals'
    },
    secondaryMuscles: [
        {
            _id: 'muscle2',
            name: 'Triceps'
        },
        {
            _id: 'muscle3',
            name: 'Deltoids'
        }
    ],
    action: {
        _id: 'action1',
        name: 'Push'
    },
    requiredEquipments: [],
    images: [
        {
            url: 'https://via.placeholder.com/300x200?text=Push-up+Demo',
            storedUrl: 'https://media.istockphoto.com/id/627795510/photo/example.jpg?s=612x612&w=0&k=20&c=lpUf5rjPVd6Kl_M6heqC8sUncR4FLmtsRzeYdTr5X_I='
        }
    ],
    videos: [],
    observations: ['Keep your core tight', 'Maintain straight line from head to heels'],
    plans: [],
    modalities: [
        {
            name: "Hogar"
        }
    ],
    tags: [],
    howTo: {
        shouldDo: ['Keep your body straight', 'Lower yourself slowly'],
        shouldNotDo: ['Don\'t let your hips sag', 'Don\'t rush the movement']
    },
    steps: [
        'Start in plank position',
        'Lower your body until chest nearly touches floor',
        'Push back up to starting position'
    ]
};

const mockBenchPressExercise: Exercise = {
    ...mockBaseExercise,
    _id: '2',
    name: 'Barbell Bench Press',
    description: 'A compound exercise that primarily targets the chest muscles.',
    requiredEquipments: [
        {
            _id: 'eq1',
            name: 'Barbell'
        },
        {
            _id: 'eq2',
            name: 'Bench'
        }
    ],
    images: [
        {
            url: 'https://via.placeholder.com/300x200?text=Bench+Press+Demo'
        }
    ]
};

// Mock training exercise group
const mockExerciseGroup: TrainingExerciseGroup = {
    type: 'normal',
    rest: 90,
    exercises: [
        {
            base: mockBaseExercise,
            sets: [
                { quantity: '12', type: 'quantity' },
                { quantity: '10', type: 'quantity' },
                { quantity: '8', type: 'quantity' }
            ],
            description: 'Focus on form over speed',
            nextSet: NextSet.increase,
            observations: ['Felt strong today', 'Could increase weight next time'],
            performedSets: [
                { quantity: '12', type: 'quantity', value: 12, weight: 0, updatedAt: new Date() },
                { quantity: '10', type: 'quantity', value: 10, weight: 0, updatedAt: new Date() }
            ]
        }
    ]
};

const mockExerciseGroupWithEquipment: TrainingExerciseGroup = {
    type: 'normal',
    rest: 120,
    exercises: [
        {
            base: mockBenchPressExercise,
            sets: [
                { quantity: '8', type: 'quantity' },
                { quantity: '6', type: 'quantity' },
                { quantity: '4', type: 'quantity' }
            ],
            description: 'Heavy bench press session',
            nextSet: NextSet.keep,
            observations: ['Good form maintained', 'Spotter needed for last set'],
            performedSets: [
                { quantity: '8', type: 'quantity', value: 8, weight: 80, updatedAt: new Date() },
                { quantity: '6', type: 'quantity', value: 6, weight: 85, updatedAt: new Date() },
                { quantity: '4', type: 'quantity', value: 4, weight: 90, updatedAt: new Date() }
            ]
        }
    ]
};

// Mock previous training days
const mockPreviousDays: TrainingDay[] = [
    {
        _id: 'day1',
        description: 'Upper Body Day',
        date: new Date('2024-01-15'),
        exerciseGroups: [
            {
                type: 'normal',
                rest: 90,
                exercises: [
                    {
                        base: mockBaseExercise,
                        sets: [
                            { quantity: '10', type: 'quantity' },
                            { quantity: '8', type: 'quantity' },
                            { quantity: '6', type: 'quantity' }
                        ],
                        nextSet: NextSet.increase,
                        observations: ['Good session', 'Ready for more weight'],
                        performedSets: [
                            { quantity: '10', type: 'quantity', value: 10, weight: 0 },
                            { quantity: '8', type: 'quantity', value: 8, weight: 0 },
                            { quantity: '6', type: 'quantity', value: 6, weight: 0 }
                        ]
                    }
                ]
            }
        ],
        requiredEquipments: [],
        rest: {
            time: 60,
            description: 'Short rest between exercises'
        },
        serieType: 'conventional'
    }
];

const mockPreviousDaysEmpty: TrainingDay[] = [];

const meta: Meta<typeof TrainingNormalExerciseGroupForm> = {
    title: 'Trainings/TrainingNormalExerciseGroupForm',
    component: TrainingNormalExerciseGroupForm,
    parameters: {
        // layout: 'centered',
        docs: {
            description: {
                component: 'A form component for tracking training exercises during a workout session. Displays exercise information, allows recording performed sets, next time adjustments, and observations.'
            }
        }
    },
    tags: ['autodocs'],
    argTypes: {
        name: {
            description: 'The form field name prefix for the exercise group',
            control: 'text'
        },
        exerciseGroup: {
            description: 'The training exercise group data containing exercises, sets, and rest information',
            control: false
        },
        previousDays: {
            description: 'Array of previous training days for comparison and history',
            control: false
        }
    },
    decorators: [
        (Story, { args }) => {
            // Create initial values based on the story args
            const initialValues = {
                exerciseGroup: {
                    0: {
                        exercises: [
                            {
                                performedSets: args.exerciseGroup?.exercises[0]?.performedSets || [],
                                nextSet: args.exerciseGroup?.exercises[0]?.nextSet || NextSet.keep,
                                observations: args.exerciseGroup?.exercises[0]?.observations || []
                            }
                        ]
                    }
                }
            };

            return (
                <BrowserRouter>
                    <div style={{ width: '100%', backgroundColor: '#f5f5f5', boxSizing: 'border-box' }}>
                        <Formik
                            initialValues={initialValues}
                            onSubmit={() => {}}
                            enableReinitialize
                        >
                            <Story />
                        </Formik>
                    </div>
                </BrowserRouter>
            );
        }
    ]
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        name: 'exerciseGroup.0',
        exerciseGroup: mockExerciseGroup,
        previousDays: mockPreviousDays
    },
    parameters: {
        docs: {
            description: {
                story: 'Default training exercise form with bodyweight exercise and previous training history.'
            }
        }
    }
};

export const WithEquipment: Story = {
    args: {
        name: 'exerciseGroup.0',
        exerciseGroup: mockExerciseGroupWithEquipment,
        previousDays: mockPreviousDays
    },
    parameters: {
        docs: {
            description: {
                story: 'Training exercise form with equipment-based exercise (bench press) showing heavier weights and different rep ranges.'
            }
        }
    }
};

export const NoPreviousHistory: Story = {
    args: {
        name: 'exerciseGroup.0',
        exerciseGroup: mockExerciseGroup,
        previousDays: mockPreviousDaysEmpty
    },
    parameters: {
        docs: {
            description: {
                story: 'Training exercise form for a new exercise with no previous training history.'
            }
        }
    }
};

export const LongRestPeriod: Story = {
    args: {
        name: 'exerciseGroup.0',
        exerciseGroup: {
            ...mockExerciseGroup,
            rest: 180
        },
        previousDays: mockPreviousDays
    },
    parameters: {
        docs: {
            description: {
                story: 'Training exercise form with longer rest period (3 minutes) typical for heavy compound movements.'
            }
        }
    }
};

export const TimeBasedExercise: Story = {
    args: {
        name: 'exerciseGroup.0',
        exerciseGroup: {
            ...mockExerciseGroup,
            exercises: [
                {
                    ...mockExerciseGroup.exercises[0],
                    base: {
                        ...mockBaseExercise,
                        name: 'Plank Hold',
                        description: 'Isometric core strengthening exercise'
                    },
                    sets: [
                        { quantity: '30', type: 'time' },
                        { quantity: '45', type: 'time' },
                        { quantity: '60', type: 'time' }
                    ],
                    performedSets: [
                        { quantity: '30', type: 'time', value: 30, weight: 0 },
                        { quantity: '45', type: 'time', value: 42, weight: 0 }
                    ]
                }
            ]
        },
        previousDays: mockPreviousDays
    },
    parameters: {
        docs: {
            description: {
                story: 'Training exercise form with time-based sets (plank hold) instead of repetition-based.'
            }
        }
    }
};

export const DecreaseDifficulty: Story = {
    args: {
        name: 'exerciseGroup.0',
        exerciseGroup: {
            ...mockExerciseGroup,
            exercises: [
                {
                    ...mockExerciseGroup.exercises[0],
                    nextSet: NextSet.decrease,
                    observations: ['Struggled with form', 'Need to reduce intensity'],
                    performedSets: [
                        { quantity: '12', type: 'quantity', value: 8, weight: 0 },
                        { quantity: '10', type: 'quantity', value: 6, weight: 0 }
                    ]
                }
            ]
        },
        previousDays: mockPreviousDays
    },
    parameters: {
        docs: {
            description: {
                story: 'Training exercise form showing a session where difficulty needs to be decreased for next time.'
            }
        }
    }
};

export const MinMaxSets: Story = {
    args: {
        name: 'exerciseGroup.0',
        exerciseGroup: {
            ...mockExerciseGroup,
            exercises: [
                {
                    ...mockExerciseGroup.exercises[0],
                    base: {
                        ...mockBaseExercise,
                        name: 'Pull-ups',
                        description: 'Upper body pulling exercise'
                    },
                    sets: [
                        { quantity: '5-8', type: 'min-max' },
                        { quantity: '4-6', type: 'min-max' },
                        { quantity: '3-5', type: 'min-max' }
                    ],
                    performedSets: [
                        { quantity: '5-8', type: 'min-max', value: 7, weight: 0 },
                        { quantity: '4-6', type: 'min-max', value: 5, weight: 0 }
                    ]
                }
            ]
        },
        previousDays: mockPreviousDays
    },
    parameters: {
        docs: {
            description: {
                story: 'Training exercise form with min-max rep ranges, allowing flexibility in performance based on daily capacity.'
            }
        }
    }
};

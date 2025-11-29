import type { Meta, StoryObj } from '@storybook/react';
import { ExerciseCard } from './ExerciseCard';
import { Exercise } from '../../exercise.interface';

// Mock exercise data
const mockExercise: Exercise = {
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

const mockExerciseWithEquipment: Exercise = {
    ...mockExercise,
    _id: '2',
    name: 'Barbell Bench Press',
    mainMuscle: {
        _id: 'muscle1',
        name: 'Pectorals'
    },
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
};

const mockExerciseNoSecondaryMuscles: Exercise = {
    ...mockExercise,
    _id: '3',
    name: 'Bicep Curls',
    mainMuscle: {
        _id: 'muscle4',
        name: 'Biceps'
    },
    secondaryMuscles: [],
    action: {
        _id: 'action2',
        name: 'Pull'
    },
};

const meta: Meta<typeof ExerciseCard> = {
    title: 'Exercises/ExerciseCard',
    component: ExerciseCard,
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                component: 'A card component that displays exercise information including name, muscles, equipment, and media.'
            }
        }
    },
    tags: ['autodocs'],
    argTypes: {
        exercise: {
            description: 'The exercise object containing all exercise data',
            control: false
        },
        draggable: {
            description: 'Whether the card should be draggable',
            control: 'boolean'
        },
        className: {
            description: 'Additional CSS class names',
            control: 'text'
        },
        onClick: {
            description: 'Callback function when card is clicked',
            action: 'clicked'
        }
    },
    decorators: [
        (Story) => (
            <div style={{ maxWidth: '325px', margin: '20px' }}>
                <Story />
            </div>
        )
    ]
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        exercise: mockExercise,
        draggable: false,
        className: '',
    }
};

export const Draggable: Story = {
    args: {
        exercise: mockExercise,
        draggable: true,
        className: '',
    },
    parameters: {
        docs: {
            description: {
                story: 'Exercise card with draggable functionality enabled.'
            }
        }
    }
};

export const WithEquipment: Story = {
    args: {
        exercise: mockExerciseWithEquipment,
        draggable: false,
        className: '',
    },
    parameters: {
        docs: {
            description: {
                story: 'Exercise card showing required equipment information.'
            }
        }
    }
};

export const NoSecondaryMuscles: Story = {
    args: {
        exercise: mockExerciseNoSecondaryMuscles,
        draggable: false,
        className: '',
    },
    parameters: {
        docs: {
            description: {
                story: 'Exercise card without secondary muscles, showing how the layout adapts.'
            }
        }
    }
};

export const WithoutImage: Story = {
    args: {
        exercise: {
            ...mockExercise,
            images: [
                {
                    url: ''
                }
            ]
        }
    }
}

export const WithoutInformation: Story = {
    args: {
        exercise: {
            ...mockExercise,
            //@ts-ignore
            action: undefined,
        }
    }
}

export const WithCustomClassName: Story = {
    args: {
        exercise: mockExercise,
        draggable: false,
        className: '' as any, // Type workaround for restrictive className type
    },
    parameters: {
        docs: {
            description: {
                story: 'Exercise card with a custom CSS class applied.'
            }
        }
    }
};

export const Interactive: Story = {
    args: {
        exercise: mockExercise,
        draggable: false,
        className: '',
    },
    parameters: {
        docs: {
            description: {
                story: 'Interactive exercise card - click to see the action logged.'
            }
        }
    },
    play: async ({ canvasElement }) => {
        // You can add interaction tests here using @storybook/test
        // const canvas = within(canvasElement);
        // const card = canvas.getByRole('button');
        // await userEvent.click(card);
    }
};

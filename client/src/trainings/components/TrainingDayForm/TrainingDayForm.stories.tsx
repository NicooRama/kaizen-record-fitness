import type {Meta, StoryObj} from '@storybook/react';
import {TrainingDayForm} from './TrainingDayForm';
import {TrainingDay, NextSet} from '../../training.interface';
import {Exercise} from '../../../exercises/exercise.interface';

const meta: Meta<typeof TrainingDayForm> = {
    title: 'Trainings/TrainingDayForm',
    component: TrainingDayForm,
    parameters: {layout: 'padded'},
    tags: ['autodocs'],
    args: {
        onSubmit: async (day) => {
            await new Promise((r) => setTimeout(r, 1000));
            console.log('submitted', day);
        },
    },
    decorators: [(Story) => <div style={{maxWidth: 480}}><Story/></div>],
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockBase: Exercise = {
    _id: 'base-1',
    name: 'Press de Banca',
    group: {_id: 'g1', name: 'Pecho', type: {_id: 't1', name: 'Muscular'} as any},
    mainMuscle: {_id: 'm1', name: 'Pectoral', type: {_id: 't1', name: 'Muscular'} as any},
    secondaryMuscles: [],
    images: [{
        url: 'https://images.unsplash.com/photo-1534368959876-26bf04f2c947?w=600',
        storedUrl: 'http://localhost:9614/storage/public/Fitness/Exercises/639b7760e7d8c04144df5a7d-0.jpg',
    }],
    description: 'Press de banca con barra',
    observations: [],
    videos: [],
    plans: [],
    action: {_id: 'a1', name: 'Empujar', type: {_id: 't1', name: 'Acción'} as any},
    requiredEquipments: [],
    modalities: [],
    tags: [],
    howTo: {shouldDo: [], shouldNotDo: []},
    steps: [],
};

const base = (id: string, name: string, groupName: string): Exercise => ({
    ...mockBase,
    _id: id,
    name,
    group: {...mockBase.group!, name: groupName},
});

const dayBase: Omit<TrainingDay, 'exerciseGroups'> = {
    _id: 'd1',
    date: new Date('2024-03-15'),
    description: '',
    requiredEquipments: [],
    rest: {time: 90, description: ''},
    serieType: 'conventional',
};

// --- Stories ---

export const NotStarted: Story = {
    args: {
        dayNumber: 1,
        day: {
            ...dayBase,
            exerciseGroups: [
                {
                    type: 'normal',
                    exercises: [
                        {
                            _id: 'e1',
                            base: base('b1', 'Press de Banca', 'Pecho'),
                            sets: [
                                {quantity: '10', type: 'quantity'},
                                {quantity: '10', type: 'quantity'},
                                {quantity: '8', type: 'quantity'},
                            ],
                            performedSets: [],
                            nextSet: NextSet.keep,
                            observations: [],
                        },
                        {
                            _id: 'e2',
                            base: base('b2', 'Press Inclinado con Mancuernas', 'Pecho'),
                            sets: [
                                {quantity: '12', type: 'quantity'},
                                {quantity: '12', type: 'quantity'},
                                {quantity: '10', type: 'quantity'},
                            ],
                            performedSets: [],
                            nextSet: NextSet.keep,
                            observations: [],
                        },
                    ],
                },
                {
                    type: 'normal',
                    exercises: [
                        {
                            _id: 'e3',
                            base: base('b3', 'Extensiones de Tríceps', 'Tríceps'),
                            sets: [
                                {quantity: '12', type: 'quantity'},
                                {quantity: '12', type: 'quantity'},
                            ],
                            performedSets: [],
                            nextSet: NextSet.keep,
                            observations: [],
                        },
                    ],
                },
            ],
        },
    },
};

export const PartiallyCompleted: Story = {
    args: {
        dayNumber: 2,
        day: {
            ...dayBase,
            date: new Date('2024-03-17'),
            exerciseGroups: [
                {
                    type: 'normal',
                    exercises: [
                        {
                            _id: 'e4',
                            base: base('b4', 'Sentadilla', 'Piernas'),
                            sets: [
                                {quantity: '5', type: 'quantity'},
                                {quantity: '5', type: 'quantity'},
                                {quantity: '5', type: 'quantity'},
                            ],
                            performedSets: [
                                {value: 5, weight: 100, quantity: '5', type: 'quantity'},
                                {value: 5, weight: 100, quantity: '5', type: 'quantity'},
                            ],
                            nextSet: NextSet.increase,
                            observations: [],
                        },
                        {
                            _id: 'e5',
                            base: base('b5', 'Peso Muerto Rumano', 'Isquiotibiales'),
                            sets: [
                                {quantity: '8', type: 'quantity'},
                                {quantity: '8', type: 'quantity'},
                                {quantity: '8', type: 'quantity'},
                            ],
                            performedSets: [],
                            nextSet: NextSet.keep,
                            observations: [],
                        },
                    ],
                },
            ],
        },
    },
};

export const WithPreviousDay: Story = {
    args: {
        dayNumber: 3,
        day: {
            ...dayBase,
            date: new Date('2024-03-22'),
            exerciseGroups: [
                {
                    type: 'normal',
                    exercises: [
                        {
                            _id: 'e6',
                            base: base('b1', 'Press de Banca', 'Pecho'),
                            sets: [
                                {quantity: '10', type: 'quantity'},
                                {quantity: '10', type: 'quantity'},
                                {quantity: '8', type: 'quantity'},
                            ],
                            performedSets: [],
                            nextSet: NextSet.keep,
                            observations: [],
                        },
                    ],
                },
            ],
        },
        previousDays: [
            {
                ...dayBase,
                _id: 'd0',
                date: new Date('2024-03-15'),
                exerciseGroups: [
                    {
                        type: 'normal',
                        exercises: [
                            {
                                _id: 'e1',
                                base: base('b1', 'Press de Banca', 'Pecho'),
                                sets: [
                                    {quantity: '10', type: 'quantity'},
                                    {quantity: '10', type: 'quantity'},
                                    {quantity: '8', type: 'quantity'},
                                ],
                                performedSets: [
                                    {value: 10, weight: 80, quantity: '10', type: 'quantity'},
                                    {value: 10, weight: 80, quantity: '10', type: 'quantity'},
                                    {value: 8, weight: 75, quantity: '8', type: 'quantity'},
                                ],
                                nextSet: NextSet.increase,
                                observations: ['Buena forma, subir peso'],
                            },
                        ],
                    },
                ],
            },
        ],
    },
};

export const WithSuperset: Story = {
    args: {
        dayNumber: 4,
        day: {
            ...dayBase,
            date: new Date('2024-03-19'),
            exerciseGroups: [
                {
                    type: 'normal',
                    exercises: [
                        {
                            _id: 'e7',
                            base: base('b7', 'Dominadas', 'Espalda'),
                            sets: [
                                {quantity: '8', type: 'quantity'},
                                {quantity: '8', type: 'quantity'},
                                {quantity: '6', type: 'quantity'},
                            ],
                            performedSets: [],
                            nextSet: NextSet.keep,
                            observations: [],
                        },
                    ],
                },
                {
                    type: 'superset',
                    exercises: [
                        {
                            _id: 'e8',
                            base: base('b8', 'Curl de Bíceps', 'Bíceps'),
                            sets: [
                                {quantity: '12', type: 'quantity'},
                                {quantity: '12', type: 'quantity'},
                                {quantity: '10', type: 'quantity'},
                            ],
                            performedSets: [],
                            nextSet: NextSet.keep,
                            observations: [],
                        },
                        {
                            _id: 'e9',
                            base: base('b9', 'Extensiones de Tríceps', 'Tríceps'),
                            sets: [
                                {quantity: '12', type: 'quantity'},
                                {quantity: '12', type: 'quantity'},
                                {quantity: '10', type: 'quantity'},
                            ],
                            performedSets: [],
                            nextSet: NextSet.keep,
                            observations: [],
                        },
                    ],
                },
            ],
        },
    },
};

import type {Meta, StoryObj} from '@storybook/react';
import {TrainingWeekDetails} from './TrainingWeekDetails';
import {TrainingDay, NextSet} from '../../training.interface';
import {Exercise} from '../../../exercises/exercise.interface';

const meta: Meta<typeof TrainingWeekDetails> = {
    title: 'Trainings/TrainingWeekDetails',
    component: TrainingWeekDetails,
    parameters: {layout: 'padded'},
    tags: ['autodocs'],
    args: {
        onDayClick: (day, index) => console.log('clicked day', index, day),
    },
    decorators: [(Story) => <div style={{maxWidth: 560}}><Story/></div>],
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockBase: Exercise = {
    _id: 'base-1',
    name: 'Ejercicio Base',
    group: {_id: 'g1', name: 'Pecho', type: {_id: 't1', name: 'Muscular'} as any},
    mainMuscle: {_id: 'm1', name: 'Pectoral', type: {_id: 't1', name: 'Muscular'} as any},
    secondaryMuscles: [],
    images: [],
    description: '',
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

const exercise = (id: string, name: string, groupName: string, performed: number, total: number) => ({
    _id: id,
    base: {...mockBase, _id: id, name, group: {...mockBase.group!, name: groupName}},
    sets: Array.from({length: total}, () => ({quantity: '10', type: 'quantity' as const})),
    performedSets: Array.from({length: performed}, () => ({
        value: 10, weight: 60, quantity: '10', type: 'quantity' as const,
    })),
    nextSet: NextSet.keep,
    observations: [],
});

const dayBase: Omit<TrainingDay, '_id' | 'date' | 'exerciseGroups'> = {
    description: '',
    requiredEquipments: [],
    rest: {time: 90, description: ''},
    serieType: 'conventional',
};

const makeDay = (
    id: string,
    date: string,
    groups: TrainingDay['exerciseGroups'],
): TrainingDay => ({...dayBase, _id: id, date: new Date(date), exerciseGroups: groups});

// --- Weeks ---

const completedWeek: TrainingDay[] = [
    makeDay('d1', '2024-03-11', [{type: 'normal', exercises: [exercise('e1', 'Press de Banca', 'Pecho', 3, 3), exercise('e2', 'Press Inclinado', 'Pecho', 3, 3)]}]),
    makeDay('d2', '2024-03-13', [{type: 'normal', exercises: [exercise('e3', 'Sentadilla', 'Piernas', 4, 4), exercise('e4', 'Peso Muerto', 'Piernas', 3, 3)]}]),
    makeDay('d3', '2024-03-15', [{type: 'normal', exercises: [exercise('e5', 'Dominadas', 'Espalda', 3, 3), exercise('e6', 'Remo con Barra', 'Espalda', 3, 3)]}]),
];

const partialWeek: TrainingDay[] = [
    makeDay('d4', '2024-03-18', [{type: 'normal', exercises: [exercise('e7', 'Press de Banca', 'Pecho', 3, 3), exercise('e8', 'Aperturas', 'Pecho', 2, 3)]}]),
    makeDay('d5', '2024-03-20', [{type: 'normal', exercises: [exercise('e9', 'Sentadilla', 'Piernas', 2, 4), exercise('e10', 'Prensa', 'Piernas', 0, 3)]}]),
    makeDay('d6', '2024-03-22', [{type: 'normal', exercises: [exercise('e11', 'Dominadas', 'Espalda', 0, 3), exercise('e12', 'Remo con Mancuerna', 'Espalda', 0, 3)]}]),
];

const notStartedWeek: TrainingDay[] = [
    makeDay('d7', '2024-03-25', [{type: 'normal', exercises: [exercise('e13', 'Press Militar', 'Hombros', 0, 4), exercise('e14', 'Elevaciones Laterales', 'Hombros', 0, 3)]}]),
    makeDay('d8', '2024-03-27', [{type: 'normal', exercises: [exercise('e15', 'Curl de Bíceps', 'Bíceps', 0, 3), exercise('e16', 'Tríceps en Polea', 'Tríceps', 0, 3)]}]),
    makeDay('d9', '2024-03-29', [
        {type: 'normal', exercises: [exercise('e17', 'Sentadilla', 'Piernas', 0, 4)]},
        {type: 'superset', exercises: [exercise('e18', 'Curl de Bíceps', 'Bíceps', 0, 3), exercise('e19', 'Tríceps en Polea', 'Tríceps', 0, 3)]},
    ]),
];

export const Completed: Story = {
    args: {days: completedWeek, number: 1},
};

export const PartiallyCompleted: Story = {
    args: {days: partialWeek, number: 2},
};

export const NotStarted: Story = {
    args: {days: notStartedWeek, number: 3},
};

export const SingleDay: Story = {
    args: {
        days: [makeDay('d10', '2024-04-01', [{type: 'normal', exercises: [exercise('e20', 'Press de Banca', 'Pecho', 1, 3)]}])],
        number: 4,
    },
};

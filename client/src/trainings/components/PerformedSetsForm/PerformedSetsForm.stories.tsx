import type {Meta, StoryObj} from '@storybook/react';
import {useForm, useFieldArray} from 'react-hook-form';
import {PerformedSetsForm, PerformedSetsFormProps} from './PerformedSetsForm';
import {PerformedSet} from '../../training.interface';

const meta: Meta<typeof PerformedSetsForm> = {
    title: 'Trainings/PerformedSetsForm',
    component: PerformedSetsForm,
    parameters: {
        layout: 'centered',
    },
    decorators: [(Story) => <div style={{width: 350}}><Story/></div>],
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockSets = [
    {quantity: '10', type: 'quantity'},
    {quantity: '10', type: 'quantity'},
    {quantity: '8', type: 'quantity'},
];

const mockPreviousSets: PerformedSet[] = [
    {value: 10, weight: 60, quantity: '10', type: 'quantity'},
    {value: 10, weight: 60, quantity: '10', type: 'quantity'},
    {value: 8, weight: 55, quantity: '8', type: 'quantity'},
];

const Wrapper = ({previousSets, defaultCompleted = []}: {previousSets: PerformedSet[], defaultCompleted?: boolean[]}) => {
    const defaultSets = mockSets.map((_, i) => ({
        weight: previousSets[i]?.weight ?? '',
        value: previousSets[i]?.value ?? '',
        completed: defaultCompleted[i] ?? false,
    }));

    const {control, watch, setValue} = useForm({defaultValues: {sets: defaultSets}});
    const {fields} = useFieldArray({control, name: 'sets'});
    const watchedSets = watch('sets');

    return (
        <PerformedSetsForm
            fields={fields}
            previousSets={previousSets}
            watchedSets={watchedSets}
            sets={mockSets}
            control={control}
            setValue={setValue}
        />
    );
};

export const Default: Story = {
    render: () => <Wrapper previousSets={mockPreviousSets}/>,
};

export const NoPreviousSets: Story = {
    render: () => <Wrapper previousSets={[]}/>,
};

export const PartiallyCompleted: Story = {
    render: () => <Wrapper previousSets={mockPreviousSets} defaultCompleted={[true, true, false]}/>,
};

export const AllCompleted: Story = {
    render: () => <Wrapper previousSets={mockPreviousSets} defaultCompleted={[true, true, true]}/>,
};

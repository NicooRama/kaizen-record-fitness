import {useState} from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {useForm} from 'react-hook-form';
import {NextSessionForm} from './NextSessionForm';
import {NextSet} from '../../training.interface';

const meta: Meta<typeof NextSessionForm> = {
    title: 'Trainings/NextSessionForm',
    component: NextSessionForm,
    parameters: {
        layout: 'centered',
    },
    decorators: [(Story) => <div style={{width: 350}}><Story/></div>],
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const Wrapper = ({initialNextSet = NextSet.keep, initialShowObservation = false}: {initialNextSet?: NextSet, initialShowObservation?: boolean}) => {
    const [nextSet, setNextSet] = useState<NextSet>(initialNextSet);
    const [showObservation, setShowObservation] = useState(initialShowObservation);
    const {control} = useForm({defaultValues: {observation: ''}});

    return (
        <NextSessionForm
            nextSet={nextSet}
            onNextSetChange={setNextSet}
            showObservation={showObservation}
            onToggleObservation={() => setShowObservation(v => !v)}
            control={control}
        />
    );
};

export const Default: Story = {
    render: () => <Wrapper/>,
};

export const WithObservationOpen: Story = {
    render: () => <Wrapper initialShowObservation={true}/>,
};

export const Increase: Story = {
    render: () => <Wrapper initialNextSet={NextSet.increase}/>,
};

export const Decrease: Story = {
    render: () => <Wrapper initialNextSet={NextSet.decrease}/>,
};

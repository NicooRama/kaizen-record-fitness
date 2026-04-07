import type {Meta, StoryObj} from '@storybook/react';
import {NextSessionButton} from './NextSessionButton';
import {NextSet} from '../../training.interface';
import {useState} from 'react';

const meta: Meta<typeof NextSessionButton> = {
    title: 'Trainings/NextSessionButton',
    component: NextSessionButton,
    parameters: {},
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const NextSessionButtonWithState = (args: any) => {
    const [value, setValue] = useState<NextSet | undefined>(args.value);
    return <NextSessionButton {...args} value={value} onChange={setValue}/>;
};

export const NoSelection: Story = {
    render: (args) => <NextSessionButtonWithState {...args} />,
    args: {
        onChange: () => {},
    },
};

export const Increase: Story = {
    render: (args) => <NextSessionButtonWithState {...args} />,
    args: {
        value: NextSet.increase,
        onChange: () => {},
    },
};

export const Decrease: Story = {
    render: (args) => <NextSessionButtonWithState {...args} />,
    args: {
        value: NextSet.decrease,
        onChange: () => {},
    },
};

export const Keep: Story = {
    render: (args) => <NextSessionButtonWithState {...args} />,
    args: {
        value: NextSet.keep,
        onChange: () => {},
    },
};

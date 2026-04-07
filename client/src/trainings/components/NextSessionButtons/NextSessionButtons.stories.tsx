import type {Meta, StoryObj} from '@storybook/react';
import {NextSessionButtons} from './NextSessionButtons';
import {NextSet} from '../../training.interface';
import {useState} from 'react';

const meta: Meta<typeof NextSessionButtons> = {
    title: 'Trainings/NextSessionButton',
    component: NextSessionButtons,
    parameters: {},
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const NextSessionButtonWithState = (args: any) => {
    const [value, setValue] = useState<NextSet | undefined>(args.value);
    return <NextSessionButtons {...args} value={value} onChange={setValue}/>;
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

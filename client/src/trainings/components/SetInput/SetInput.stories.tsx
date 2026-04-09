import type {Meta, StoryObj} from '@storybook/react';
import {SetInput} from './SetInput';

const meta: Meta<typeof SetInput> = {
    title: 'Trainings/SetInput',
    component: SetInput,
    parameters: {
        layout: 'centered',
    },
    decorators: [(Story) => <div style={{width: 80}}>
        <Story/>
    </div>],
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
    args: {
        type: 'number',
        placeholder: '-',
        hasValue: false,
    },
};

export const WithValue: Story = {
    args: {
        type: 'number',
        placeholder: '-',
        hasValue: true,
        defaultValue: 60,
    },
};

export const Focused: Story = {
    args: {
        type: 'number',
        placeholder: '-',
        hasValue: false,
        autoFocus: true,
    },
};

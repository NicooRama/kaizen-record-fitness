import type {Meta, StoryObj} from '@storybook/react';
import {ExerciseProgressBar} from './ExerciseProgressBar';

const meta: Meta<typeof ExerciseProgressBar> = {
    title: 'Trainings/ExerciseProgressBar',
    component: ExerciseProgressBar,
    parameters: {
        layout: 'centered',
    },
    decorators: [(Story) => <div style={{width: 350}}><Story/></div>],
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        completedPercentage: 50,
        completedSetsCount: 2,
        totalSetsCount: 4,
    },
};

export const NotStarted: Story = {
    args: {
        completedPercentage: 0,
        completedSetsCount: 0,
        totalSetsCount: 4,
    },
};

export const FullyCompleted: Story = {
    args: {
        completedPercentage: 100,
        completedSetsCount: 3,
        totalSetsCount: 3,
    },
};

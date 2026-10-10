import type {Meta, StoryObj} from "@storybook/react-vite";
import {AutoGrid} from "@consus/react-ui";
import {ExerciseCard} from "./ExerciseCard";
import {ExerciseCardSkeleton} from "./ExerciseCardSkeleton";
import {exerciseExample, exerciseWithoutMediaExample} from "../../exercise.examples";

const meta: Meta<typeof ExerciseCard> = {
    title: 'Ejercicios/ExerciseCard',
    component: ExerciseCard,
    decorators: [(Story) => <AutoGrid minItemWidth={240}><Story/></AutoGrid>],
};

export default meta;

type Story = StoryObj<typeof ExerciseCard>;

export const Default: Story = {args: {exercise: exerciseExample}};

export const SinImagen: Story = {args: {exercise: exerciseWithoutMediaExample}};

export const Skeleton: Story = {render: () => <ExerciseCardSkeleton/>};

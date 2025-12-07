import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';
import { SortSelect } from './SortSelect';
import {routerDecorator} from "../../../../../../storybook/decorators/router.decorator";


const meta: Meta<typeof SortSelect> = {
    title: 'GridData/SortSelect',
    component: SortSelect,
    decorators: [routerDecorator],
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
        defaultOption: {
            control: 'text',
            description: 'The default sort option value',
        },
        options: {
            control: 'object',
            description: 'Array of sort options with value, label, and icon',
        },
        text: {
            control: 'text',
            description: 'Label text for the sort selector',
        },
        className: {
            control: 'text',
            description: 'Additional CSS class names',
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockOptions = [
    { value: '-updatedAt', label: 'Última actualización (reciente primero)', icon: 'clock' },
    { value: 'updatedAt', label: 'Última actualización (antiguo primero)', icon: 'clock' },
    { value: 'name', label: 'Nombre (A-Z)', icon: 'sort-alpha-down' },
    { value: '-name', label: 'Nombre (Z-A)', icon: 'sort-alpha-up' },
    { value: 'startDate', label: 'Fecha de inicio (antiguo primero)', icon: 'calendar' },
    { value: '-startDate', label: 'Fecha de inicio (reciente primero)', icon: 'calendar' },
];

export const Default: Story = {
    args: {
        defaultOption: '-updatedAt',
        options: mockOptions,
        text: 'Ordenar por',
    },
};

export const CustomText: Story = {
    args: {
        defaultOption: '-updatedAt',
        options: mockOptions,
        text: 'Sort by',
    },
};

export const MinimalOptions: Story = {
    args: {
        defaultOption: 'name',
        options: [
            { value: 'name', label: 'Name (A-Z)', icon: 'sort' },
            { value: '-name', label: 'Name (Z-A)', icon: 'sort' },
        ],
        text: 'Order',
    },
};

export const DateOptions: Story = {
    args: {
        defaultOption: '-createdAt',
        options: [
            { value: '-createdAt', label: 'Created (newest first)', icon: 'calendar' },
            { value: 'createdAt', label: 'Created (oldest first)', icon: 'calendar' },
            { value: '-updatedAt', label: 'Updated (newest first)', icon: 'clock' },
            { value: 'updatedAt', label: 'Updated (oldest first)', icon: 'clock' },
        ],
        text: 'Sort by date',
    },
};

import type { Meta, StoryObj } from '@storybook/react';
import { Text } from '@consus/react-ui';
import { GridHeader } from './GridHeader';
import { SortOption } from '../SortSelect/SortSelect';
import {routerDecorator} from "../../../../../../storybook/decorators/router.decorator";
import {widthDecorator} from "../../../../../../storybook/decorators/width.decorator";

const meta: Meta<typeof GridHeader> = {
    title: 'GridData/GridHeader',
    component: GridHeader,
    parameters: {
    },
    tags: ['autodocs'],
    decorators: [routerDecorator, widthDecorator(1000)],
    argTypes: {
        className: {
            control: 'text',
            description: 'Additional CSS class names',
        },
        leftContent: {
            control: 'text',
            description: 'Content to display on the left side',
        },
        rightContent: {
            control: 'text',
            description: 'Content to display on the right side',
        },
        items: {
            control: 'object',
            description: 'Array of items for count display',
        },
        itemsText: {
            control: 'text',
            description: 'Text to display after item count',
        },
        sortOptions: {
            control: 'object',
            description: 'Sort options for the default sort selector',
        },
        defaultSortOption: {
            control: 'text',
            description: 'Default sort option value',
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockSortOptions: SortOption[] = [
    { value: '-updatedAt', label: 'Última actualización (reciente primero)', icon: 'clock' },
    { value: 'updatedAt', label: 'Última actualización (antiguo primero)', icon: 'clock' },
    { value: 'name', label: 'Nombre (A-Z)', icon: 'sort-alpha-down' },
    { value: '-name', label: 'Nombre (Z-A)', icon: 'sort-alpha-up' },
];

const mockItems = Array.from({ length: 5 }, (_, i) => ({ id: i + 1, name: `Item ${i + 1}` }));

export const Default: Story = {
    args: {
        items: mockItems,
        itemsText: 'entrenamientos',
        sortOptions: mockSortOptions,
        defaultSortOption: '-updatedAt',
    },
};

export const CustomLeftContent: Story = {
    args: {
        leftContent: <Text size="md" weight="bold">Custom Header Text</Text>,
        rightContent: <Text size="sm">Right side content</Text>,
        items: [],
        itemsText: '',
        sortOptions: [],
        defaultSortOption: '',
    },
};

export const NoItems: Story = {
    args: {
        items: [],
        itemsText: 'entrenamientos',
        sortOptions: mockSortOptions,
        defaultSortOption: '-updatedAt',
    },
};

export const ManyItems: Story = {
    args: {
        items: Array.from({ length: 150 }, (_, i) => ({ id: i + 1, name: `Item ${i + 1}` })),
        itemsText: 'ejercicios',
        sortOptions: mockSortOptions,
        defaultSortOption: 'name',
    },
};

export const MinimalSortOptions: Story = {
    args: {
        items: mockItems,
        itemsText: 'items',
        sortOptions: [
            { value: 'name', label: 'Name (A-Z)', icon: 'sort' },
            { value: '-name', label: 'Name (Z-A)', icon: 'sort' },
        ],
        defaultSortOption: 'name',
    },
};

export const CustomRightContent: Story = {
    args: {
        items: mockItems,
        itemsText: 'results',
        leftContent: <Text size="sm"><Text weight="semiBold">{mockItems.length}</Text> results found</Text>,
        rightContent: <Text size="sm" color="fade">Last updated: Today</Text>,
        sortOptions: [],
        defaultSortOption: '',
    },
};

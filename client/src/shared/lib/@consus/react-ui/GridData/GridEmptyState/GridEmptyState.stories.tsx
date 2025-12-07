import type { Meta, StoryObj } from '@storybook/react';
import { GridEmptyState } from './GridEmptyState';

const meta: Meta<typeof GridEmptyState> = {
    title: 'GridData/GridEmptyState',
    component: GridEmptyState,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
        title: {
            control: 'text',
            description: 'The message to display when no data is found',
        },
        buttonText: {
            control: 'text',
            description: 'The text for the action button',
        },
        cleanFilters: {
            action: 'cleanFilters',
            description: 'Function to call when the button is clicked',
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        title: 'No se ha encontrado ningun ejercicio para los filtros seleccionados.',
        cleanFilters: () => console.log('Filters cleaned'),
    },
};

export const CustomButton: Story = {
    args: {
        title: 'No se encontraron resultados con tu búsqueda.',
        buttonText: 'Limpiar búsqueda',
        cleanFilters: () => console.log('Search cleared'),
    },
};

export const ShortMessage: Story = {
    args: {
        title: 'Sin resultados',
        buttonText: 'Reiniciar',
        cleanFilters: () => console.log('Reset'),
    },
};

export const LongMessage: Story = {
    args: {
        title: 'No se ha encontrado ningún elemento que coincida con los criterios de búsqueda seleccionados. Por favor, intenta con diferentes filtros o limpia los filtros actuales.',
        buttonText: 'Limpiar todos los filtros',
        cleanFilters: () => console.log('All filters cleared'),
    },
};

import type { Meta, StoryObj } from '@storybook/react';
import { PageTitle } from './PageTitle';

const meta: Meta<typeof PageTitle> = {
    title: 'GridData/PageTitle',
    component: PageTitle,
    parameters: {
    },
    tags: ['autodocs'],
    argTypes: {
        children: {
            control: 'text',
            description: 'The title text to display',
        },
        className: {
            control: 'text',
            description: 'Additional CSS class names',
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: 'Page Title',
    },
};

export const ExerciseTitle: Story = {
    args: {
        children: 'Ejercicios',
    },
};

export const LongTitle: Story = {
    args: {
        children: 'Gestión de Entrenamientos y Rutinas Personalizadas',
    },
};

export const ShortTitle: Story = {
    args: {
        children: 'Inicio',
    },
};

export const WithCustomClass: Story = {
    args: {
        children: 'Configuración',
        className: 'custom-title-class',
    },
};

export const WithSubtitle: Story = {
    args: {
        children: 'Panel de Administración',
    },
};

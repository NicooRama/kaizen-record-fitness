import type { Meta, StoryObj } from '@storybook/react';

// Simple Button component for demonstration
const Button = ({ primary = false, size = 'medium', label, ...props }: {
  primary?: boolean;
  size?: 'small' | 'medium' | 'large';
  label: string;
  onClick?: () => void;
}) => {
  const mode = primary ? 'primary' : 'secondary';
  return (
    <button
      type="button"
      className={['button', `button--${size}`, `button--${mode}`].join(' ')}
      style={{
        backgroundColor: primary ? '#1ea7fd' : 'transparent',
        color: primary ? 'white' : '#333',
        border: '1px solid #1ea7fd',
        borderRadius: '4px',
        padding: size === 'small' ? '8px 12px' : size === 'large' ? '12px 24px' : '10px 16px',
        fontSize: size === 'small' ? '12px' : size === 'large' ? '16px' : '14px',
        cursor: 'pointer',
      }}
      {...props}
    >
      {label}
    </button>
  );
};

const meta: Meta<typeof Button> = {
  title: 'Example/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    primary: true,
    label: 'Button',
  },
};

export const Secondary: Story = {
  args: {
    label: 'Button',
  },
};

export const Large: Story = {
  args: {
    size: 'large',
    label: 'Button',
  },
};

export const Small: Story = {
  args: {
    size: 'small',
    label: 'Button',
  },
};

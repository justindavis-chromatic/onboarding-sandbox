import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { StatusBadge } from './StatusBadge';

const meta = {
  component: StatusBadge,
  tags: ['ai-generated'],
} satisfies Meta<typeof StatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = { args: { status: 'open' } };

export const InProgress: Story = {
  args: { status: 'in_progress' },
  play: async ({ canvas }) => {
    // The status key is mapped to a human label, not rendered raw.
    await expect(canvas.getByText('In progress')).toBeInTheDocument();
  },
};

export const Resolved: Story = { args: { status: 'resolved' } };

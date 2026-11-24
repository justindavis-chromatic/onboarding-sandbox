import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { PriorityBadge } from './PriorityBadge';

const meta = {
  component: PriorityBadge,
  tags: ['ai-generated'],
} satisfies Meta<typeof PriorityBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Low: Story = { args: { priority: 'low' } };
export const Medium: Story = { args: { priority: 'medium' } };
export const High: Story = { args: { priority: 'high' } };

export const Urgent: Story = {
  args: { priority: 'urgent' },
  play: async ({ canvas }) => {
    // The priority key is mapped to a human label, not rendered raw.
    await expect(canvas.getByText('Urgent')).toBeInTheDocument();
  },
};

export const CssCheck: Story = {
  args: { priority: 'urgent' },
  play: async ({ canvas }) => {
    const badge = canvas.getByText('Urgent');
    // PriorityBadge.css: .badge--urgent { background: #c92a2a } — fails if component CSS did not load.
    await expect(getComputedStyle(badge).backgroundColor).toBe('rgb(201, 42, 42)');
  },
};

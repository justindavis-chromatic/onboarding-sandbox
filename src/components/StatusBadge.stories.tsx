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

/**
 * Intentionally flaky: for trying out Chromatic's quarantine feature.
 * The badge renders the same every time, but the play function fails on about
 * half of all runs, so Chromatic reports an intermittent interaction test
 * failure (a capture error). Delete this story once you are done testing.
 * https://www.chromatic.com/docs/quarantine-tests/
 * Chromatic attempt 5: pushed to re-run this story until it flakes.
 */
export const FlakyDemo: Story = {
  args: { status: 'open' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Open')).toBeInTheDocument();
    const roll = Math.random();
    await expect(roll, `Intentional flake (rolled ${roll.toFixed(2)})`).toBeGreaterThanOrEqual(0.5);
  },
};

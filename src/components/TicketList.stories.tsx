import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { mockTickets } from '../../.storybook/msw-handlers';
import { TicketList } from './TicketList';

const meta = {
  component: TicketList,
  tags: ['ai-generated'],
  args: { tickets: mockTickets, onResolve: fn(), onRetry: fn() },
} satisfies Meta<typeof TicketList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Loading: Story = { args: { loading: true } };

export const Error: Story = {
  args: { error: 'Failed to load tickets (500)' },
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent('Failed to load tickets (500)');
    await userEvent.click(canvas.getByRole('button', { name: /try again/i }));
    await expect(args.onRetry).toHaveBeenCalledOnce();
  },
};

export const Empty: Story = { args: { tickets: [] } };

export const OneItem: Story = { args: { tickets: mockTickets.slice(0, 1) } };

export const ManyItems: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('listitem')).toHaveLength(mockTickets.length);
  },
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { allModes } from '../../.storybook/modes';
import { TicketCard } from './TicketCard';

const meta = {
  component: TicketCard,
  tags: ['ai-generated'],
  parameters: {
    // Snapshot every TicketCard story in both themes.
    chromatic: { modes: { light: allModes.light, dark: allModes.dark } },
  },
  args: {
    ticket: {
      id: 'T-1042',
      title: 'Snapshots differ between local and CI fonts',
      customer: 'Acme Corp',
      priority: 'high',
      status: 'open',
      createdAt: '2026-11-12T14:00:00Z',
    },
    onResolve: fn(),
  },
} satisfies Meta<typeof TicketCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {
  play: async ({ canvas, userEvent, args }) => {
    // createdAt is formatted in UTC; status is shown as a StatusBadge.
    await expect(canvas.getByText(/Acme Corp/)).toHaveTextContent('Acme Corp · Nov 12');
    await expect(canvas.getByText('Open')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button'));
    await expect(args.onResolve).toHaveBeenCalledWith('T-1042');
  },
};

export const InProgress: Story = {
  args: {
    ticket: {
      id: 'T-1041',
      title: 'TurboSnap bails on lockfile change',
      customer: 'Globex',
      priority: 'urgent',
      status: 'in_progress',
      createdAt: '2026-11-11T09:30:00Z',
    },
  },
};

export const Resolved: Story = {
  args: {
    ticket: {
      id: 'T-1035',
      title: "Rename the 'mobile' mode",
      customer: 'Umbrella',
      priority: 'low',
      status: 'resolved',
      createdAt: '2026-11-03T11:00:00Z',
    },
  },
  play: async ({ canvas }) => {
    // Resolved tickets drop the resolve action.
    await expect(canvas.queryByRole('button')).not.toBeInTheDocument();
  },
};

export const LongTitle: Story = {
  args: {
    ticket: {
      id: 'T-1050',
      title:
        'Visual tests flake on the checkout page only when the promo banner animation is still running at capture time in Safari',
      customer: 'Massive Dynamic',
      priority: 'medium',
      status: 'open',
      createdAt: '2026-11-15T08:00:00Z',
    },
  },
};

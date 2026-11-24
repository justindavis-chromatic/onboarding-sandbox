import type { Meta, StoryObj } from '@storybook/react-vite';
import { delay, http, HttpResponse } from 'msw';
import { expect } from 'storybook/test';
import App from './App';
import { API_URL } from './api';

const meta = {
  component: App,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof App>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    // Tickets arrive from the shared MSW GET /tickets handler.
    await expect(await canvas.findByText('TurboSnap bails on lockfile change')).toBeVisible();
    await expect(canvas.getByText('3 open of 4')).toBeInTheDocument();
  },
};

export const Loading: Story = {
  async beforeEach({ msw }) {
    msw.use(
      http.get(`${API_URL}/tickets`, async () => {
        await delay('infinite');
        return HttpResponse.json([]);
      }),
    );
  },
};

export const LoadError: Story = {
  async beforeEach({ msw }) {
    msw.use(
      http.get(`${API_URL}/tickets`, async () => {
        await delay(800);
        return new HttpResponse(null, { status: 500 });
      }),
    );
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole('alert', {}, { timeout: 3000 })).toHaveTextContent(
      'Failed to load tickets (500)',
    );
  },
};

export const CreateTicket: Story = {
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText('TurboSnap bails on lockfile change');
    await userEvent.type(canvas.getByLabelText('Title'), 'Baselines missing after rebase');
    await userEvent.type(canvas.getByLabelText('Customer'), 'Hooli');
    await userEvent.click(canvas.getByRole('button', { name: /create ticket/i }));
    // The POST /tickets handler echoes the new ticket, which is prepended to the list.
    await expect(await canvas.findByText('Baselines missing after rebase')).toBeVisible();
    await expect(canvas.getByText('4 open of 5')).toBeInTheDocument();
  },
};

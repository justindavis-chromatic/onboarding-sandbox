import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { NewTicketForm } from './NewTicketForm';

const meta = {
  component: NewTicketForm,
  tags: ['ai-generated'],
  args: { onSubmit: fn() },
} satisfies Meta<typeof NewTicketForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ValidationError: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.type(canvas.getByLabelText('Title'), 'Bug');
    await userEvent.click(canvas.getByRole('button', { name: /create ticket/i }));
    await expect(canvas.getByRole('alert')).toHaveTextContent('Title must be at least 5 characters.');
    await expect(args.onSubmit).not.toHaveBeenCalled();
  },
};

export const Filled: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.type(canvas.getByLabelText('Title'), 'Baselines missing after rebase');
    await userEvent.type(canvas.getByLabelText('Customer'), 'Hooli');
    await userEvent.selectOptions(canvas.getByLabelText('Priority'), 'urgent');
    await userEvent.click(canvas.getByRole('button', { name: /create ticket/i }));
    await expect(args.onSubmit).toHaveBeenCalledWith({
      title: 'Baselines missing after rebase',
      customer: 'Hooli',
      priority: 'urgent',
    });
    // The form resets after a successful submit.
    await expect(canvas.getByLabelText('Title')).toHaveValue('');
  },
};

export const Submitting: Story = {
  // Never resolves, so the form stays in its submitting state.
  args: { onSubmit: fn(() => new Promise<void>(() => {})) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Title'), 'Baselines missing after rebase');
    await userEvent.type(canvas.getByLabelText('Customer'), 'Hooli');
    await userEvent.click(canvas.getByRole('button', { name: /create ticket/i }));
    await expect(canvas.getByRole('button', { name: /creating/i })).toBeDisabled();
  },
};

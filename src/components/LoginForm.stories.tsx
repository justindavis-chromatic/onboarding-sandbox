import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { LoginForm } from './LoginForm';

const meta = {
  component: LoginForm,
  tags: ['ai-generated'],
  args: { onSubmit: fn() },
} satisfies Meta<typeof LoginForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const InvalidEmail: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.type(canvas.getByLabelText('Email'), 'not-an-email');
    await userEvent.type(canvas.getByLabelText('Password'), 'hunter2');
    await userEvent.click(canvas.getByRole('button', { name: /sign in/i }));
    await expect(canvas.getByRole('alert')).toHaveTextContent('Enter a valid email address.');
    await expect(args.onSubmit).not.toHaveBeenCalled();
  },
};

export const MissingPassword: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.type(canvas.getByLabelText('Email'), 'ada@example.com');
    await userEvent.click(canvas.getByRole('button', { name: /sign in/i }));
    await expect(canvas.getByRole('alert')).toHaveTextContent('Password is required.');
    await expect(args.onSubmit).not.toHaveBeenCalled();
  },
};

export const SuccessfulSubmit: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.type(canvas.getByLabelText('Email'), '  ada@example.com ');
    await userEvent.type(canvas.getByLabelText('Password'), 'hunter2');
    await userEvent.click(canvas.getByRole('button', { name: /sign in/i }));
    await expect(args.onSubmit).toHaveBeenCalledWith({
      email: 'ada@example.com',
      password: 'hunter2',
    });
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
  },
};

export const Submitting: Story = {
  // Never resolves, so the form stays in its submitting state.
  args: { onSubmit: fn(() => new Promise<void>(() => {})) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Email'), 'ada@example.com');
    await userEvent.type(canvas.getByLabelText('Password'), 'hunter2');
    await userEvent.click(canvas.getByRole('button', { name: /sign in/i }));
    await expect(canvas.getByRole('button', { name: /signing in/i })).toBeDisabled();
  },
};

export const ServerError: Story = {
  args: { onSubmit: fn(() => Promise.reject(new Error('Incorrect email or password.'))) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Email'), 'ada@example.com');
    await userEvent.type(canvas.getByLabelText('Password'), 'wrong-password');
    await userEvent.click(canvas.getByRole('button', { name: /sign in/i }));
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Incorrect email or password.');
    // Password is cleared after a failed attempt; email is kept.
    await expect(canvas.getByLabelText('Password')).toHaveValue('');
    await expect(canvas.getByLabelText('Email')).toHaveValue('ada@example.com');
  },
};

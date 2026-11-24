import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { ThemeToggle } from './ThemeToggle';

const meta = {
  component: ThemeToggle,
  tags: ['ai-generated'],
  args: { theme: 'light', onChange: fn() },
} satisfies Meta<typeof ThemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Light: Story = {
  play: async ({ canvas, userEvent, args }) => {
    // The label names the theme you'd switch *to*, and onChange receives that theme.
    await userEvent.click(canvas.getByRole('button', { name: 'Dark mode' }));
    await expect(args.onChange).toHaveBeenCalledWith('dark');
  },
};

export const Dark: Story = { args: { theme: 'dark' } };

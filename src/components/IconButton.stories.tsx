import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconButton } from './IconButton';
import { expect, fn, userEvent } from 'storybook/test';

const meta = { component: IconButton, } satisfies Meta<typeof IconButton>

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: { icon: 'i', 'aria-label': 'Resolve ticket', onClick: fn() },
    play: async ({ args, canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'Resolve ticket' }));
        await expect(args.onClick).toHaveBeenCalledOnce();
    },
};

export const Dark: Story = {
    args: { icon: 'i', 'aria-label': 'Resolve ticket', onClick: fn() },
    globals: { theme: 'dark' },
};

export const KeyboardAccessible: Story = {
    args: { icon: 'i', 'aria-label': 'Resolve ticket', onClick: fn() },
    play: async ({ args, canvas, userEvent }) => {
        await userEvent.tab();
        await expect(canvas.getByRole('button')).toHaveFocus();
        await userEvent.keyboard('{Enter}');
        await userEvent.keyboard(' ');
        await expect(args.onClick).toHaveBeenCalledTimes(2);
    }
}
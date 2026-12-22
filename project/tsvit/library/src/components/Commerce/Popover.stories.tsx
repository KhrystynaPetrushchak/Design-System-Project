import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Popover } from './Popover';
import { docs } from '../stories-kit';

const meta = {
  title: 'Feedback/Popover',
  component: Popover,
  parameters: {
    ...docs(`Extra help behind a button.

**Anatomy:** button, panel with title and text.

**Use:** Short help that can wait.

**Accessibility:** A disclosure: aria-expanded, Escape and outside clicks close it.

**Responsive:** Fixed width; place it where it fits.

**Tokens:** panel/*. **Limits:** No arrow in code; no automatic repositioning.`),
  },
  args: {
    trigger: 'Size help',
    title: 'Not sure about your size?',
    children: 'Message us and we will help you choose.',
  },
} satisfies Meta<typeof Popover>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [
    (Story) => (
      <div style={{ display: 'grid', placeItems: 'start center', minHeight: '16rem' }}>
        {Story()}
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Size help' });
    await userEvent.click(button);
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard('{Escape}');
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(button);
  },
};

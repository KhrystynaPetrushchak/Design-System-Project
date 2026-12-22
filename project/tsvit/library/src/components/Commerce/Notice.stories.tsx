import type { Meta, StoryObj } from '@storybook/react-vite';
import { Notice } from './Notice';
import { docs } from '../stories-kit';

const meta = {
  title: 'Feedback/Notice',
  component: Notice,
  parameters: {
    ...docs(`A message about what happened.

**Anatomy:** icon, text, optional close.

**Use:** Next to what it is about.

**Accessibility:** Errors and warnings use role alert, others status. Icon and text, not colour alone.

**Responsive:** Text wraps.

**Tokens:** notice/*. **Limits:** Plain text only.`),
  },
  args: { children: 'We ship the day your payment clears.' },
} satisfies Meta<typeof Notice>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Success: Story = { args: { type: 'success', children: 'Added to your bag.' } };
export const Warning: Story = {
  args: { type: 'warning', children: 'Sets cannot be returned or exchanged.' },
};
export const Failed: Story = {
  args: { type: 'error', children: 'Something went wrong. Try again.' },
};
export const Dismissible: Story = { args: { onDismiss: () => undefined } };
export const Small: Story = { args: { size: 'small' } };
export const Large: Story = { args: { size: 'large' } };

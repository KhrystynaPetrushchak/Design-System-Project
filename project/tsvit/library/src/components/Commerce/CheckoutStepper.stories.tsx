import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { CheckoutStepper } from './CheckoutStepper';
import { docs } from '../stories-kit';

const meta = {
  title: 'Checkout/CheckoutStepper',
  component: CheckoutStepper,
  parameters: {
    ...docs(`Where the user is in checkout (CheckoutStep parts).

**Anatomy:** numbered markers, labels, lines.

**Use:** Three short steps.

**Accessibility:** An ordered list; aria-current step; done and problem are spoken.

**Responsive:** Smaller below 1024 wide.

**Tokens:** step/*. **Limits:** Three or four steps with one-word labels.`),
  },
  args: { steps: ['Bag', 'Delivery', 'Payment'], current: 2, onStepClick: fn() },
} satisfies Meta<typeof CheckoutStepper>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: /Bag/ }));
    await expect(args.onStepClick).toHaveBeenCalledWith(1);
  },
};
export const First: Story = { args: { current: 1 } };
export const Problem: Story = { args: { current: 3, error: 2 } };

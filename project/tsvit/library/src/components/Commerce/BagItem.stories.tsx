import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { BagItem } from './BagItem';
import { docs } from '../stories-kit';

const meta = {
  title: 'Checkout/BagItem',
  component: BagItem,
  parameters: {
    ...docs(`One set in the bag.

**Anatomy:** photo, name, size, price, quantity, remove.

**Use:** In the drawer and the order summary.

**Accessibility:** Remove and quantity are named with the set; errors are announced.

**Responsive:** Fills its column.

**Tokens:** card/*, field/helper/error. **Limits:** One size per row.`),
  },
  args: { name: 'Black Flame', detail: 'Size M', price: '1 000 UAH', onRemove: fn() },
} satisfies Meta<typeof BagItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Remove Black Flame' }),
    );
    await expect(args.onRemove).toHaveBeenCalled();
  },
};
export const Loading: Story = { args: { loading: true } };
export const WithError: Story = { args: { error: 'Only 1 left', max: 1 } };
export const Disabled: Story = { args: { disabled: true } };

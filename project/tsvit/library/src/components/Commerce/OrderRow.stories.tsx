import type { Meta, StoryObj } from '@storybook/react-vite';
import { OrderRow } from './OrderRow';
import { docs } from '../stories-kit';

const meta = {
  title: 'Account/OrderRow',
  component: OrderRow,
  parameters: {
    ...docs(`One past order.

**Anatomy:** title, date and total, status badge.

**Use:** In the orders list.

**Accessibility:** The row is one link.

**Responsive:** Status wraps under the text if narrow.

**Tokens:** card/*, badge/*. **Limits:** Four statuses.`),
  },
  args: {
    title: 'Order 0001',
    detail: '22 December · 1 000 UAH',
    status: 'awaiting',
    href: '#order-1',
  },
} satisfies Meta<typeof OrderRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Paid: Story = { args: { status: 'paid' } };
export const Shipped: Story = { args: { status: 'shipped' } };
export const Delivered: Story = { args: { status: 'delivered' } };
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

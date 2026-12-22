import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProductCard } from './ProductCard';
import { docs } from '../stories-kit';

const meta = {
  title: 'Product and content/ProductCard',
  component: ProductCard,
  parameters: {
    ...docs(`One product in a list.

**Anatomy:** photo, name, price, badge.

**Use:** In catalogue grids.

**Accessibility:** The whole card is one link named by its text. Sold out is a disabled link. Loading is announced.

**Responsive:** Fixed widths per size, never wider than its column.

**Tokens:** card/*, price/*, badge/*. **Limits:** No buttons inside the card.`),
  },
  args: { name: 'Black Flame', price: '1 000 UAH', href: '#black-flame' },
} satisfies Meta<typeof ProductCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Sale: Story = {
  args: { oldPrice: '1 200 UAH', badge: { label: 'Sale', type: 'sale' } },
};
export const SoldOut: Story = { args: { soldOut: true } };
export const Loading: Story = { args: { loading: true } };
export const Small: Story = { args: { size: 'small' } };
export const Large: Story = { args: { size: 'large' } };
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

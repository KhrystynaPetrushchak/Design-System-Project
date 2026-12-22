import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';
import { docs } from '../stories-kit';

const meta = {
  title: 'Product and content/Badge',
  component: Badge,
  parameters: {
    ...docs(`A short status on a product.

**Anatomy:** label.

**Use:** One per card.

**Accessibility:** Text carries the meaning, not colour alone.

**Responsive:** Does not wrap.

**Tokens:** badge/*. **Limits:** One or two words.`),
  },
  args: { children: 'New' },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Sale: Story = { args: { type: 'sale', children: 'Sale' } };
export const Neutral: Story = { args: { type: 'neutral', children: 'Set' } };
export const SoldOut: Story = { args: { type: 'soldout', children: 'Sold out' } };
export const Small: Story = { args: { size: 'small' } };
export const Large: Story = { args: { size: 'large' } };
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Price } from './Price';
import { docs } from '../stories-kit';

const meta = {
  title: 'Product and content/Price',
  component: Price,
  parameters: {
    ...docs(`A price, a sale price or a lowest price.

**Anatomy:** current amount, optional old amount.

**Use:** On cards and product pages.

**Accessibility:** Sale prices are read as Price and Was.

**Responsive:** Wraps if narrow.

**Tokens:** price/*. **Limits:** The app formats the number and currency.`),
  },
  args: { amount: '1 000 UAH' },
} satisfies Meta<typeof Price>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Sale: Story = { args: { oldAmount: '1 200 UAH' } };
export const From: Story = { args: { from: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Small: Story = { args: { size: 'small' } };
export const Large: Story = { args: { size: 'large' } };
export const OnWine: Story = {
  args: { surface: 'wine', oldAmount: '1 200 UAH' },
  parameters: { surface: 'wine' },
};

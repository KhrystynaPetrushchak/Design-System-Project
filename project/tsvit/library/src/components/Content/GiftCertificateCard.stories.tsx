import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { GiftCertificateCard } from './GiftCertificateCard';
import { docs } from '../stories-kit';

const meta = {
  title: 'Product and content/GiftCertificateCard',
  component: GiftCertificateCard,
  parameters: {
    ...docs(`A certificate amount to choose.

**Anatomy:** title, amount, note, check when selected.

**Use:** Offer a few amounts side by side.

**Accessibility:** A toggle button with aria-pressed.

**Responsive:** Fixed widths per size.

**Tokens:** card/*. **Limits:** Amounts come from the app.`),
  },
  args: { amount: '2 000 UAH', onSelect: fn() },
} satisfies Meta<typeof GiftCertificateCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button'));
    await expect(args.onSelect).toHaveBeenCalled();
  },
};
export const Selected: Story = { args: { selected: true } };
export const Disabled: Story = { args: { disabled: true, note: 'Not available' } };
export const Small: Story = { args: { size: 'small' } };
export const Large: Story = { args: { size: 'large' } };
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { CardPaymentForm } from './CardPaymentForm';
import { docs } from '../stories-kit';

const meta = {
  title: 'Checkout/CardPaymentForm',
  component: CardPaymentForm,
  parameters: {
    ...docs(`Card details.

**Anatomy:** title, number, expiry, code, name, pay button.

**Use:** Last checkout step.

**Accessibility:** Labelled fields with cc autocomplete; errors are linked to fields.

**Responsive:** Expiry and code share a row.

**Tokens:** form/*, field/*. **Limits:** It does not validate, store or send card data. For real payments prefer the fields hosted by the payment provider, so card numbers never touch the shop.`),
  },
  args: { onSubmit: fn() },
} satisfies Meta<typeof CardPaymentForm>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    // Published test card number; no real card data in stories.
    await userEvent.type(canvas.getByLabelText('Card number'), '4242 4242 4242 4242');
    await userEvent.click(canvas.getByRole('button', { name: 'Pay' }));
    await expect(args.onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ number: '4242424242424242' }),
    );
  },
};
export const WithError: Story = { args: { errors: { number: 'Check the card number.' } } };

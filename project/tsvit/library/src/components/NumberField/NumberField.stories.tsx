import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { NumberField } from './NumberField';
import { docs } from '../stories-kit';

const meta = {
  title: 'Inputs/NumberField',
  component: NumberField,
  parameters: docs(`A number typed by hand, such as a certificate amount.

**Anatomy:** label, box, message.

**Use:** For bag quantities use QuantityStepper.

**Accessibility:** Phones show digits; limits are written in helper text.

**Responsive:** Fills its container.

**Tokens:** field/*. **Limits:** Keeps digits only; range checks belong to the app.`),
  args: { label: 'Amount, UAH', helperText: 'From 500 UAH (placeholder)' },
} satisfies Meta<typeof NumberField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText('Amount, UAH');
    await userEvent.type(input, '12a00');
    await expect(input).toHaveValue('1200');
  },
};

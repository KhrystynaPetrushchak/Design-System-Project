import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { QuantityStepper } from './QuantityStepper';
import { Stack, docs } from '../stories-kit';

const meta = {
  title: 'Inputs/QuantityStepper',
  component: QuantityStepper,
  parameters: docs(`How many of one item are in the bag.

**Anatomy:** minus, value, plus.

**Use:** Removing an item is a separate action.

**Accessibility:** Buttons are named; arrows step in the field; the new quantity is announced.

**Responsive:** Same size on all screens.

**Tokens:** option/*. **Limits:** Pass labels in the page language.`),
  args: { onChange: fn() },
} satisfies Meta<typeof QuantityStepper>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', { name: 'Decrease quantity' })).toBeDisabled();
    await userEvent.click(canvas.getByRole('button', { name: 'Increase quantity' }));
    await expect(args.onChange).toHaveBeenCalledWith(2);
  },
};
export const Sizes: Story = {
  render: (args) => (
    <Stack>
      <QuantityStepper {...args} size="small" />
      <QuantityStepper {...args} size="medium" />
      <QuantityStepper {...args} size="large" />
      <QuantityStepper {...args} disabled defaultValue={2} />
    </Stack>
  ),
};
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

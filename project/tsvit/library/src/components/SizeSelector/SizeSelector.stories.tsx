import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { TextLink } from '../TextLink';
import { SizeSelector } from './SizeSelector';
import { docs } from '../stories-kit';

const meta = {
  title: 'Inputs/SizeSelector',
  component: SizeSelector,
  parameters: docs(`The row of sizes on a product page, made of SizeOption parts.

**Anatomy:** legend, options, size guide link, error.

**Use:** Link the size guide next to it.

**Accessibility:** A radio group; out of stock is struck through and announced; errors describe the group.

**Responsive:** Options wrap.

**Tokens:** option/*. **Limits:** XS to XL are placeholders until the size chart arrives.`),
  args: {
    label: 'Size',
    sizes: [
      { value: 'XS' },
      { value: 'S' },
      { value: 'M' },
      { value: 'L' },
      { value: 'XL', disabled: true },
    ],
    onChange: fn(),
    help: <TextLink href="#size-guide">Size guide</TextLink>,
  },
} satisfies Meta<typeof SizeSelector>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByText('M'));
    await expect(args.onChange).toHaveBeenCalledWith('M');
  },
};
export const WithError: Story = { args: { error: 'Choose a size' } };
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

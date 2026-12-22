import type { Meta, StoryObj } from '@storybook/react-vite';
import {} from 'storybook/test';
import { Slider } from './Slider';
import { Stack, docs } from '../stories-kit';

const meta = {
  title: 'Inputs/Slider',
  component: Slider,
  parameters: docs(`A value or a range on a line, such as a price filter.

**Anatomy:** track, fill, one or two thumbs, value text.

**Use:** Always show the chosen value.

**Accessibility:** Native range inputs; arrows step; the value is read with its unit.

**Responsive:** Fills its container.

**Tokens:** control/*. **Limits:** Figures are placeholders until real prices exist.`),
  args: {
    label: 'Price',
    min: 0,
    max: 4000,
    step: 100,
    defaultValue: 1600,
    formatValue: (value: number) => `${value} UAH`,
  },
  render: (args) => (
    <Stack>
      <Slider {...args} />
    </Stack>
  ),
} satisfies Meta<typeof Slider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {};
export const Range: Story = { args: { defaultValue: [800, 2400] } };
export const Disabled: Story = { args: { disabled: true } };
export const OnWine: Story = {
  args: { surface: 'wine', defaultValue: [800, 2400] },
  parameters: { surface: 'wine' },
};

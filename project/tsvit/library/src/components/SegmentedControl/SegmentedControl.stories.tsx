import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { SegmentedControl } from './SegmentedControl';
import { docs } from '../stories-kit';

const meta = {
  title: 'Inputs/SegmentedControl',
  component: SegmentedControl,
  parameters: docs(`Two to four views of the same content, made of Segment parts.

**Anatomy:** group of equal segments.

**Use:** Labels are one or two words.

**Accessibility:** A radio group: arrows move and select.

**Responsive:** Segments share the width.

**Tokens:** option/*. **Limits:** Not for navigation; use Tabs.`),
  args: {
    label: 'View',
    items: [
      { value: 'grid', label: 'Grid' },
      { value: 'list', label: 'List' },
    ],
    onChange: fn(),
  },
} satisfies Meta<typeof SegmentedControl>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.tab();
    await userEvent.keyboard('{ArrowRight}');
    await expect(within(canvasElement).getByRole('radio', { name: 'List' })).toBeChecked();
    await expect(args.onChange).toHaveBeenCalledWith('list');
  },
};
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Tabs } from './Tabs';
import { docs } from '../stories-kit';

const meta = {
  title: 'Navigation/Tabs',
  component: Tabs,
  parameters: {
    ...docs(`Switches panels of one page (Tab parts).

**Anatomy:** tab list and panels.

**Use:** Related content that does not need its own page.

**Accessibility:** Arrows, Home and End move and select; Tab goes into the panel.

**Responsive:** The list scrolls sideways when narrow.

**Tokens:** nav/item/*. **Limits:** Not for navigation between pages.`),
  },
  args: {
    label: 'Product details',
    onChange: fn(),
    items: [
      { value: 'description', label: 'Description', content: 'Lace set with soft cups.' },
      { value: 'size', label: 'Size', content: 'Ask us if you are between sizes.' },
      { value: 'reviews', label: 'Reviews', count: 12, content: 'Twelve reviews.' },
    ],
  },
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.tab();
    await userEvent.keyboard('{ArrowRight}');
    await expect(within(canvasElement).getByRole('tab', { name: 'Size' })).toHaveFocus();
    await expect(args.onChange).toHaveBeenCalledWith('size');
    await userEvent.keyboard('{End}');
    await expect(within(canvasElement).getByRole('tabpanel')).toHaveTextContent('Twelve reviews.');
  },
};
export const Small: Story = { args: { size: 'small' } };
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

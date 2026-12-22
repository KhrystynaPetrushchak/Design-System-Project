import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { MenuItem } from './MenuItem';
import { docs } from '../stories-kit';

const meta = {
  title: 'Navigation/MenuItem',
  component: MenuItem,
  parameters: {
    ...docs(`A row in the mobile menu.

**Anatomy:** label, arrow or chevron, sub-items.

**Use:** Link items go to a page; expandable items open a group.

**Accessibility:** Expandable items are buttons with aria-expanded.

**Responsive:** Full width; long labels wrap.

**Tokens:** nav/item/*. **Limits:** One level of sub-items.`),
  },
  args: { children: 'Sets' },
} satisfies Meta<typeof MenuItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Expandable: Story = {
  args: { subItems: <MenuItem href="#lace">Lace sets</MenuItem> },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Sets' });
    await userEvent.click(button);
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(within(canvasElement).getByRole('link', { name: 'Lace sets' })).toBeVisible();
  },
};
export const Link: Story = { args: { href: '#sets' } };
export const Selected: Story = { args: { href: '#sets', selected: true } };
export const OnWine: Story = {
  args: { href: '#sets', surface: 'wine', selected: true },
  parameters: { surface: 'wine' },
};

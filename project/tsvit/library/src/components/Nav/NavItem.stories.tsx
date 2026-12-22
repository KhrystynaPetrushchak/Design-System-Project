import type { Meta, StoryObj } from '@storybook/react-vite';
import { NavItem } from './NavItem';
import { docs } from '../stories-kit';

const meta = {
  title: 'Navigation/NavItem',
  component: NavItem,
  parameters: {
    ...docs(`One destination.

**Anatomy:** label and indicator.

**Use:** Top in a header, side in a sidebar.

**Accessibility:** A link; the current one has aria-current.

**Responsive:** Labels do not wrap.

**Tokens:** nav/item/*. **Limits:** Keep labels short.`),
  },
  args: { children: 'Sets', href: '#sets' },
} satisfies Meta<typeof NavItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Selected: Story = { args: { selected: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Side: Story = { args: { type: 'side', selected: true } };
export const Small: Story = { args: { size: 'small' } };
export const OnWine: Story = {
  args: { surface: 'wine', selected: true },
  parameters: { surface: 'wine' },
};

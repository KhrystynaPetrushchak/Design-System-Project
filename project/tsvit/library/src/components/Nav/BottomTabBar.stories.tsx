import type { Meta, StoryObj } from '@storybook/react-vite';
import { BottomTabBar } from './BottomTabBar';
import { tabs } from './data';
import { docs } from '../stories-kit';

const meta = {
  title: 'Navigation/BottomTabBar',
  component: BottomTabBar,
  parameters: {
    ...docs(`Phone navigation (BottomTabItem parts).

**Anatomy:** three to five icon and label items.

**Use:** On phones, fixed to the bottom by the page.

**Accessibility:** A named nav; the current item has aria-current.

**Responsive:** Items share the width.

**Tokens:** nav/tab-bar/*. **Limits:** Not for desktop.`),
    layout: 'fullscreen',
  },
  args: { items: [...tabs] },
} satisfies Meta<typeof BottomTabBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

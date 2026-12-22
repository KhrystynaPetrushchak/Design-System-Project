import type { Meta, StoryObj } from '@storybook/react-vite';
import { Sidebar } from './Sidebar';
import { links } from './data';
import { docs } from '../stories-kit';

const meta = {
  title: 'Navigation/Sidebar',
  component: Sidebar,
  parameters: {
    ...docs(`Side navigation for catalogue pages.

**Anatomy:** heading and side NavItems.

**Use:** On wide screens.

**Accessibility:** A nav named by its heading.

**Responsive:** Fixed width; hide on phones.

**Tokens:** nav/*. **Limits:** One level.`),
  },
  args: { title: 'Catalogue', links },
} satisfies Meta<typeof Sidebar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

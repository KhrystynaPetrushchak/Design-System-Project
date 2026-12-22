import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Header } from './Header';
import { links } from './data';
import { docs } from '../stories-kit';

const meta = {
  title: 'Navigation/Header',
  component: Header,
  parameters: {
    ...docs(`Top bar of every page.

**Anatomy:** logo, links, language, actions.

**Use:** Once per page.

**Accessibility:** Landmarks header and nav; every icon button has a name.

**Responsive:** Below 1024 wide the links, language and saved move to the menu.

**Tokens:** nav/bar/*. **Limits:** Four links fit; more need a menu.`),
    layout: 'fullscreen',
  },
  args: { links, language: 'uk', onMenu: fn() },
} satisfies Meta<typeof Header>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

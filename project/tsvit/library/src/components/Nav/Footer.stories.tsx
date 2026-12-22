import type { Meta, StoryObj } from '@storybook/react-vite';
import { Footer } from './Footer';
import { columns } from './data';
import { docs } from '../stories-kit';

const meta = {
  title: 'Navigation/Footer',
  component: Footer,
  parameters: {
    ...docs(`End of every page.

**Anatomy:** logo, link columns, note.

**Use:** Once per page.

**Accessibility:** Each column is a named nav with a heading.

**Responsive:** Columns stack below 1024 wide.

**Tokens:** nav/bar/*, link/*. **Limits:** Links only, no forms.`),
    layout: 'fullscreen',
  },
  args: {
    columns,
    note: 'Lingerie cannot be returned or exchanged. Ask us about your size before you order.',
  },
} satisfies Meta<typeof Footer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

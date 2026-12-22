import type { Meta, StoryObj } from '@storybook/react-vite';
import { Breadcrumbs } from './Breadcrumbs';
import { docs } from '../stories-kit';

const meta = {
  title: 'Navigation/Breadcrumbs',
  component: Breadcrumbs,
  parameters: {
    ...docs(`Where the page sits (BreadcrumbItem parts).

**Anatomy:** links, chevrons, current page.

**Use:** Two or more levels deep.

**Accessibility:** An ordered list in a named nav; the last item has aria-current.

**Responsive:** Wraps onto more lines.

**Tokens:** nav/*. **Limits:** Do not use on the home page.`),
  },
  args: {
    items: [
      { label: 'Home', href: '#home' },
      { label: 'Sets', href: '#sets' },
      { label: 'Lace set' },
    ],
  },
} satisfies Meta<typeof Breadcrumbs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Small: Story = { args: { size: 'small' } };
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

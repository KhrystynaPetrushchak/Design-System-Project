import type { Meta, StoryObj } from '@storybook/react-vite';
import { OrderSteps } from './OrderSteps';
import { docs } from '../stories-kit';

const meta = {
  title: 'Product and content/OrderSteps',
  component: OrderSteps,
  parameters: {
    ...docs(`How ordering works.

**Anatomy:** number, title, text.

**Use:** On the home and how-to-order pages.

**Accessibility:** An ordered list; the printed numbers are hidden from screen readers.

**Responsive:** Columns from 1024 wide, a stack below.

**Tokens:** nav/bar/*. **Limits:** Three or four steps.`),
    layout: 'fullscreen',
  },
  args: {
    steps: [
      { title: 'Choose your set', text: 'Send us the name of the set and your size.' },
      { title: 'Send your address', text: 'Tell us where to deliver it.' },
      { title: 'Pay in advance', text: 'We ship the day your payment clears.' },
    ],
  },
} satisfies Meta<typeof OrderSteps>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

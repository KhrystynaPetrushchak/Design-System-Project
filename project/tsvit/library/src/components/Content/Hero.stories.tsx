import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Hero } from './Hero';
import { docs } from '../stories-kit';

const meta = {
  title: 'Product and content/Hero',
  component: Hero,
  parameters: {
    ...docs(`The opening banner.

**Anatomy:** title, text, actions, photo.

**Use:** Once, at the top of the home page.

**Accessibility:** A real heading; choose its level.

**Responsive:** Photo above the text below 1024 wide.

**Tokens:** nav/bar/*, button/*. **Limits:** One or two actions.`),
    layout: 'fullscreen',
  },
  args: {
    title: 'Feel confident every day',
    text: 'Lingerie sets made in Ukraine. Ask us about your size before you order.',
    actions: (
      <>
        <Button size="large">Shop sets</Button>
        <Button size="large" variant="secondary">
          Size guide
        </Button>
      </>
    ),
  },
} satisfies Meta<typeof Hero>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const OnWine: Story = {
  args: {
    surface: 'wine',
    actions: (
      <>
        <Button size="large" surface="wine">
          Shop sets
        </Button>
        <Button size="large" variant="secondary" surface="wine">
          Size guide
        </Button>
      </>
    ),
  },
  parameters: { surface: 'wine' },
};

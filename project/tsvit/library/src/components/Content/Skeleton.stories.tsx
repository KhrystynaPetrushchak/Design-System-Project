import type { Meta, StoryObj } from '@storybook/react-vite';
import { Skeleton } from './Skeleton';
import { docs } from '../stories-kit';

const meta = {
  title: 'Product and content/Skeleton',
  component: Skeleton,
  parameters: {
    ...docs(`Holds the place of content that is loading.

**Anatomy:** lines and blocks.

**Use:** While content loads.

**Accessibility:** Hidden from screen readers; the region around it should say it is busy.

**Responsive:** Fixed widths per size.

**Tokens:** skeleton/bg. **Limits:** No animation.`),
  },
  args: {},
} satisfies Meta<typeof Skeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Image: Story = { args: { type: 'image' } };
export const Card: Story = { args: { type: 'card' } };
export const Small: Story = { args: { size: 'small' } };
export const Large: Story = { args: { size: 'large' } };
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

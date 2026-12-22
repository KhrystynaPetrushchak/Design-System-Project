import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { ImageGallery } from './ImageGallery';
import { docs } from '../stories-kit';

const meta = {
  title: 'Product and content/ImageGallery',
  component: ImageGallery,
  parameters: {
    ...docs(`Photos of one product.

**Anatomy:** photo, thumbnails or dots.

**Use:** On the product page.

**Accessibility:** Each choice is a named toggle button; the photo has alt text.

**Responsive:** Thumbnails from 1024 wide; dots and swipe below.

**Tokens:** card/*, nav/item/indicator. **Limits:** No zoom. Alt texts must be unique.`),
  },
  args: { images: [1, 2, 3, 4].map((n) => ({ alt: `Black Flame, photo ${n}` })) },
} satisfies Meta<typeof ImageGallery>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Photo 2' }));
    await expect(canvas.getByRole('img', { name: 'Black Flame, photo 2' })).toBeVisible();
  },
};
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

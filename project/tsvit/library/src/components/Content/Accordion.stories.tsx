import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Accordion } from './Accordion';
import { docs } from '../stories-kit';

const meta = {
  title: 'Product and content/Accordion',
  component: Accordion,
  parameters: {
    ...docs(`Questions that open in place (AccordionItem parts).

**Anatomy:** heading button and panel.

**Use:** Delivery, size and care answers.

**Accessibility:** Buttons inside headings with aria-expanded; Enter and Space toggle.

**Responsive:** Full width; titles wrap.

**Tokens:** accordion/*. **Limits:** Do not hide what everyone needs.`),
  },
  args: {
    items: [
      {
        title: 'Delivery and payment',
        children: 'We ship your set the day your payment clears.',
        defaultOpen: true,
      },
      { title: 'Returns', children: 'Lingerie cannot be returned or exchanged.' },
      { title: 'Care', children: 'Wash by hand in cool water.' },
      { title: 'Gift wrapping', children: 'Not available yet.', disabled: true },
    ],
  },
} satisfies Meta<typeof Accordion>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByRole('button', { name: 'Returns' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    await expect(canvas.getByRole('region', { name: 'Returns' })).toBeVisible();
  },
};
export const Small: Story = { args: { size: 'small' } };
export const Large: Story = { args: { size: 'large' } };
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

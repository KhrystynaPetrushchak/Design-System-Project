import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from './Avatar';
import { docs } from '../stories-kit';

const meta = {
  title: 'Product and content/Avatar',
  component: Avatar,
  parameters: {
    ...docs(`A person in account areas.

**Anatomy:** initials or icon in a circle.

**Use:** Header of account pages.

**Accessibility:** Always named; a button only when it does something.

**Responsive:** Fixed size.

**Tokens:** avatar/*. **Limits:** No photos.`),
  },
  args: { label: 'Olena Koval', initials: 'OK' },
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithIcon: Story = { args: { initials: '' } };
export const Button: Story = { args: { onClick: () => undefined, label: 'Open account' } };
export const Small: Story = { args: { size: 'small' } };
export const Large: Story = { args: { size: 'large' } };
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { EmptyState } from './EmptyState';
import { docs } from '../stories-kit';

const meta = {
  title: 'Feedback/EmptyState',
  component: EmptyState,
  parameters: {
    ...docs(`Says why a list is empty and what to do.

**Anatomy:** icon, title, text, action.

**Use:** Empty bag, search and saved list.

**Accessibility:** A heading and text.

**Responsive:** Centred, wraps.

**Tokens:** nav/bar/*. **Limits:** One action.`),
  },
  args: { action: <Button variant="secondary">Shop sets</Button> },
} satisfies Meta<typeof EmptyState>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Search: Story = { args: { type: 'search' } };
export const Saved: Story = { args: { type: 'saved' } };
export const Small: Story = { args: { size: 'small' } };
export const Large: Story = { args: { size: 'large' } };
export const OnWine: Story = {
  args: {
    surface: 'wine',
    action: (
      <Button variant="secondary" surface="wine">
        Shop sets
      </Button>
    ),
  },
  parameters: { surface: 'wine' },
};

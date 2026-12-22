import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { IconButton } from '../IconButton';
import { Tooltip } from './Tooltip';
import { docs } from '../stories-kit';

const meta = {
  title: 'Feedback/Tooltip',
  component: Tooltip,
  parameters: {
    ...docs(`Names an icon button on hover and focus.

**Anatomy:** bubble.

**Use:** Only to repeat or add a few words.

**Accessibility:** role tooltip, linked by aria-describedby; Escape hides it.

**Responsive:** Touch screens have no hover: never put needed text here.

**Tokens:** tooltip/*. **Limits:** No arrow in code; no automatic repositioning.`),
  },
  args: {
    label: 'Save to favourites',
    children: <IconButton icon="heart" label="Save" variant="tertiary" />,
  },
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [
    (Story) => (
      <div style={{ display: 'grid', placeItems: 'center', minHeight: '10rem' }}>{Story()}</div>
    ),
  ],
  play: async ({ canvasElement }) => {
    await userEvent.tab();
    await expect(within(canvasElement).getByRole('tooltip')).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect(within(canvasElement).queryByRole('tooltip')).toBeNull();
    (document.activeElement as HTMLElement).blur();
    await userEvent.tab();
  },
};

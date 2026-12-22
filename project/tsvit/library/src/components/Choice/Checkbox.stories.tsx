import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Checkbox } from './Choice';
import { Stack, docs } from '../stories-kit';

const meta = {
  title: 'Inputs/Checkbox',
  component: Checkbox,
  parameters: docs(`An independent yes or no choice.

**Anatomy:** box, mark, label.

**Use:** Write the label so that checked means yes.

**Accessibility:** Native checkbox; Space toggles; indeterminate is announced as mixed.

**Responsive:** The whole row is at least 44 high.

**Tokens:** control/*. **Limits:** The app controls the indeterminate state.`),
  args: { label: 'Send me news about new sets' },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const control = within(canvasElement).getByRole('checkbox', {
      name: 'Send me news about new sets',
    });
    await userEvent.tab();
    await userEvent.keyboard(' ');
    await expect(control).toBeChecked();
  },
};
export const States: Story = {
  render: (args) => (
    <Stack>
      <Checkbox {...args} size="small" />
      <Checkbox {...args} defaultChecked />
      <Checkbox {...args} size="large" defaultChecked />
      <Checkbox {...args} error />
      <Checkbox {...args} disabled />
      <Checkbox {...args} disabled defaultChecked />
      <Checkbox {...args} indeterminate />
    </Stack>
  ),
};
export const OnWine: Story = {
  parameters: { surface: 'wine' },
  render: (args) => (
    <Stack>
      <Checkbox {...args} surface="wine" />
      <Checkbox {...args} surface="wine" defaultChecked />
    </Stack>
  ),
};

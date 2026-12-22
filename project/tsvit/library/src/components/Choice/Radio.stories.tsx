import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Radio } from './Choice';
import { Stack, docs } from '../stories-kit';

const meta = {
  title: 'Inputs/Radio',
  component: Radio,
  parameters: docs(`One choice from a small group.

**Anatomy:** circle, dot, label.

**Use:** Two to five options in a fieldset with a legend.

**Accessibility:** Native radio; arrows move within the group.

**Responsive:** The whole row is at least 44 high.

**Tokens:** control/*. **Limits:** Group and legend are written by the app.`),
  args: { label: 'Nova Poshta' },
} satisfies Meta<typeof Radio>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const control = within(canvasElement).getByRole('radio', { name: 'Nova Poshta' });
    await userEvent.tab();
    await userEvent.keyboard(' ');
    await expect(control).toBeChecked();
  },
};
export const States: Story = {
  render: (args) => (
    <Stack>
      <Radio {...args} size="small" />
      <Radio {...args} defaultChecked />
      <Radio {...args} size="large" defaultChecked />
      <Radio {...args} error />
      <Radio {...args} disabled />
      <Radio {...args} disabled defaultChecked />
    </Stack>
  ),
};
export const OnWine: Story = {
  parameters: { surface: 'wine' },
  render: (args) => (
    <Stack>
      <Radio {...args} surface="wine" />
      <Radio {...args} surface="wine" defaultChecked />
    </Stack>
  ),
};

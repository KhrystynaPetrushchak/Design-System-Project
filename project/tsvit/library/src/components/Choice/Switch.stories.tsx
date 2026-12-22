import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Switch } from './Choice';
import { Stack, docs } from '../stories-kit';

const meta = {
  title: 'Inputs/Switch',
  component: Switch,
  parameters: docs(`Turns a setting on or off at once.

**Anatomy:** track, thumb, label.

**Use:** Use a Checkbox when a form must be submitted.

**Accessibility:** Announced as a switch; state shown by thumb position.

**Responsive:** The whole row is at least 44 high.

**Tokens:** control/*. **Limits:** The label does not change with the state.`),
  args: { label: 'Email me about my order' },
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const control = within(canvasElement).getByRole('switch', { name: 'Email me about my order' });
    await userEvent.tab();
    await userEvent.keyboard(' ');
    await expect(control).toBeChecked();
  },
};
export const States: Story = {
  render: (args) => (
    <Stack>
      <Switch {...args} size="small" />
      <Switch {...args} defaultChecked />
      <Switch {...args} size="large" defaultChecked />
      <Switch {...args} error />
      <Switch {...args} disabled />
      <Switch {...args} disabled defaultChecked />
    </Stack>
  ),
};
export const OnWine: Story = {
  parameters: { surface: 'wine' },
  render: (args) => (
    <Stack>
      <Switch {...args} surface="wine" />
      <Switch {...args} surface="wine" defaultChecked />
    </Stack>
  ),
};

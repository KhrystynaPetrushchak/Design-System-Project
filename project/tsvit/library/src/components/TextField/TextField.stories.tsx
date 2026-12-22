import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { TextField } from './TextField';
import { Stack, docs } from '../stories-kit';

const meta = {
  title: 'Inputs/TextField',
  component: TextField,
  parameters: docs(`A single line of text, or a text area.

**Anatomy:** label, box with optional icons, helper or error message, counter.

**Use:** Do not use the placeholder as the label. Error text says how to fix the problem.

**Accessibility:** Label is linked to the input; helper and error describe it; errors set aria-invalid and have an icon.

**Responsive:** Fills its container.

**Tokens:** field/*. **Limits:** Validation logic belongs to the app.`),
  args: {
    label: 'Name',
    placeholder: 'Your name',
    helperText: 'As on your parcel',
    onChange: fn(),
  },
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const input = within(canvasElement).getByRole('textbox', { name: 'Name' });
    await userEvent.type(input, 'Olena');
    await expect(args.onChange).toHaveBeenLastCalledWith('Olena');
  },
};
export const Sizes: Story = {
  render: (args) => (
    <Stack>
      <TextField {...args} size="small" />
      <TextField {...args} size="medium" />
      <TextField {...args} size="large" />
    </Stack>
  ),
};
export const States: Story = {
  render: (args) => (
    <Stack>
      <TextField {...args} defaultValue="Olena Koval" />
      <TextField {...args} readOnly defaultValue="Olena Koval" />
      <TextField {...args} disabled />
      <TextField {...args} error="Enter your name" />
    </Stack>
  ),
};
export const TextArea: Story = {
  args: {
    label: 'Comment',
    multiline: true,
    showCounter: true,
    maxLength: 200,
    helperText: 'Optional',
  },
};
export const OnWine: Story = {
  parameters: { surface: 'wine' },
  render: (args) => (
    <Stack>
      <TextField {...args} surface="wine" />
      <TextField {...args} surface="wine" error="Enter your name" />
    </Stack>
  ),
};

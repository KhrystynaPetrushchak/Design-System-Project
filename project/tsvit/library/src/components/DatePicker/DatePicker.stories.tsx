import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { DatePicker } from './DatePicker';
import { docs } from '../stories-kit';

const meta = {
  title: 'Inputs/DatePicker',
  component: DatePicker,
  parameters: docs(`A date typed as DD.MM.YYYY or picked from a calendar.

**Anatomy:** label, input, calendar button, dialog, message.

**Use:** For a delivery day or a birthday.

**Accessibility:** A date can be typed without opening the calendar; Escape returns focus to the button.

**Responsive:** The calendar opens under the field.

**Tokens:** field/*, option/*, panel/*. **Limits:** The app validates impossible or unavailable dates.`),
  args: { label: 'Date', helperText: 'Day, month, year', defaultValue: new Date(2026, 11, 22) },
  render: (args) => (
    <div style={{ minHeight: '28rem', maxWidth: '20rem' }}>
      <DatePicker {...args} />
    </div>
  ),
} satisfies Meta<typeof DatePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Open calendar' });
    await userEvent.click(button);
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByLabelText('Date')).toHaveValue('22.12.2026');
    await expect(button).toHaveFocus();
  },
};
export const WithError: Story = { args: { error: 'Choose a later date' } };

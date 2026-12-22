import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { PasswordField } from './PasswordField';
import { docs } from '../stories-kit';

const meta = {
  title: 'Inputs/PasswordField',
  component: PasswordField,
  parameters: docs(`A password with a button that shows or hides it.

**Anatomy:** label, box, show button, message.

**Use:** State the rules in helper text before the user types. Never block paste.

**Accessibility:** The button has its own name and pressed state.

**Responsive:** Fills its container.

**Tokens:** field/*. **Limits:** Pass toggleLabel in the page language.`),
  args: { label: 'Password', helperText: 'At least 8 characters' },
} satisfies Meta<typeof PasswordField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Password');
    await expect(input).toHaveAttribute('type', 'password');
    await userEvent.click(canvas.getByRole('button', { name: 'Show password' }));
    await expect(input).toHaveAttribute('type', 'text');
  },
};

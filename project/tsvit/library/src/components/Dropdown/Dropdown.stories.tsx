import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Dropdown } from './Dropdown';
import { delivery, docs } from '../stories-kit';

const meta = {
  title: 'Inputs/Dropdown',
  component: Dropdown,
  parameters: docs(`One choice from a short list.

**Anatomy:** label, button showing the value, chevron, list, message.

**Use:** Under five options, consider radio buttons.

**Accessibility:** Enter, Space or arrows open; arrows move; Enter picks; Escape closes.

**Responsive:** Fills its container.

**Tokens:** field/*, option/*, panel/*. **Limits:** Single choice only.`),
  args: {
    label: 'Delivery service',
    placeholder: 'Choose a service',
    helperText: 'Ships the day payment arrives',
    options: delivery,
    onChange: fn(),
  },
  render: (args) => (
    <div style={{ minHeight: '18rem', maxWidth: '20rem' }}>
      <Dropdown {...args} />
    </div>
  ),
} satisfies Meta<typeof Dropdown>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const field = within(canvasElement).getByRole('combobox', { name: 'Delivery service' });
    await userEvent.tab();
    await userEvent.keyboard('{Enter}{ArrowDown}{Enter}');
    await expect(args.onChange).toHaveBeenCalledWith('ukr');
    await expect(field).toHaveTextContent('Ukrposhta');
  },
};
export const Open: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('combobox'));
  },
};
export const WithError: Story = { args: { error: 'Choose a service' } };
export const Disabled: Story = { args: { disabled: true, defaultValue: 'nova' } };
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

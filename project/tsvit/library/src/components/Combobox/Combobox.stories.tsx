import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Combobox } from './Combobox';
import { delivery, docs } from '../stories-kit';

const meta = {
  title: 'Inputs/Combobox',
  component: Combobox,
  parameters: docs(`Type to filter a long list, such as cities.

**Anatomy:** label, input, chevron, list, message.

**Use:** Show a clear message when nothing matches.

**Accessibility:** Arrows move, Enter picks, Escape closes; the number of matches is announced.

**Responsive:** Fills its container.

**Tokens:** field/*, option/*, panel/*. **Limits:** Matches by substring; no transliteration.`),
  args: {
    label: 'Delivery service',
    placeholder: 'Choose a service',
    helperText: 'Ships the day payment arrives',
    options: delivery,
    onChange: fn(),
  },
  render: (args) => (
    <div style={{ minHeight: '18rem', maxWidth: '20rem' }}>
      <Combobox {...args} />
    </div>
  ),
} satisfies Meta<typeof Combobox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const field = within(canvasElement).getByRole('combobox', { name: 'Delivery service' });
    await userEvent.type(field, 'pick');
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(args.onChange).toHaveBeenCalledWith('pickup');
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

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { SearchField } from './SearchField';
import { docs } from '../stories-kit';

const meta = {
  title: 'Inputs/SearchField',
  component: SearchField,
  parameters: docs(`Search for sets, with an optional results panel.

**Anatomy:** search icon, input, clear button, results with loading and empty states.

**Use:** Placeholder gives an example.

**Accessibility:** Arrow keys move through results, Enter opens one, Escape closes then clears.

**Responsive:** Fills its container.

**Tokens:** field/*, option/*, panel/*. **Limits:** The app supplies the matches.`),
  args: { label: 'Search', placeholder: 'Search sets and colours', onSelect: fn() },
  render: (args) => (
    <div style={{ minHeight: '16rem', maxWidth: '20rem' }}>
      <SearchField {...args} />
    </div>
  ),
} satisfies Meta<typeof SearchField>;
export default meta;
type Story = StoryObj<typeof meta>;

const results = [
  { value: 'flame', label: 'Black Flame' },
  { value: 'wine', label: 'Wine Night' },
];
export const Default: Story = {
  args: { results },
  play: async ({ canvasElement, args }) => {
    const input = within(canvasElement).getByRole('combobox', { name: 'Search' });
    await userEvent.type(input, 'bl');
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(args.onSelect).toHaveBeenCalledWith('flame');
  },
};
export const Empty: Story = {
  args: { results: [] },
  play: async ({ canvasElement }) => {
    await userEvent.type(within(canvasElement).getByRole('combobox'), 'zz');
    await expect(within(canvasElement).getByText(/No sets found/)).toBeVisible();
  },
};
export const Loading: Story = {
  args: { results: [], loading: true },
  play: async ({ canvasElement }) => {
    await userEvent.type(within(canvasElement).getByRole('combobox'), 'bl');
  },
};
export const Plain: Story = { args: { defaultValue: 'Black Flame' } };

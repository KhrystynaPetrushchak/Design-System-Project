import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { DropdownList } from './Listbox';
import { delivery, docs } from '../stories-kit';

const meta = {
  title: 'Inputs/DropdownList',
  component: DropdownList,
  parameters:
    docs(`The panel of options under Dropdown and Combobox, made of ListItem rows. Normally not used alone.

**Anatomy:** panel, option rows with a check or checkbox.

**Use:** Scrolls after seven rows.

**Accessibility:** role listbox; selection shown by a check, not colour alone.

**Responsive:** Takes the width of its field.

**Tokens:** option/*, panel/*. **Limits:** Keyboard behaviour comes from the owning field.`),
  args: {
    id: 'list',
    label: 'Delivery service',
    items: delivery,
    selected: ['nova'],
    onSelect: fn(),
  },
} satisfies Meta<typeof DropdownList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {};
export const Multiple: Story = { args: { multiple: true, selected: ['nova', 'pickup'] } };

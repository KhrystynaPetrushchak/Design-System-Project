import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { iconNames } from '../../icons/paths';
import { IconButton } from './IconButton';

const meta = {
  title: 'Actions/IconButton',
  component: IconButton,
  args: { icon: 'heart', label: 'Save' },
  argTypes: { icon: { control: 'select', options: iconNames } },
  parameters: {
    docs: {
      description: {
        component: `A button with only an icon, for familiar actions: save, bag, menu, close. Use **Button** when the meaning is not obvious.

**Anatomy:** square container and one icon.

**Accessibility:** \`label\` is required and becomes the accessible name. Toggles use \`pressed\`, announced as pressed. A count on the bag must also be in the label.

**Responsive:** same size on mobile and desktop; small keeps a 44px hit area.

**Tokens:** \`icon-button/*\`. **Related:** Button. **Limits:** one icon per button.`,
      },
    },
  },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

const row = {
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--tsvit-space-component-lg)',
} as const;

export const Primary: Story = {};
export const Secondary: Story = { args: { variant: 'secondary' } };
export const Tertiary: Story = { args: { variant: 'tertiary' } };

export const Sizes: Story = {
  render: (args) => (
    <div style={row}>
      <IconButton {...args} size="small" />
      <IconButton {...args} size="medium" />
      <IconButton {...args} size="large" />
    </div>
  ),
};

export const Toggle: Story = {
  args: { variant: 'secondary' },
  render: function Render(args) {
    const [pressed, setPressed] = useState(false);
    return <IconButton {...args} pressed={pressed} onClick={() => setPressed(!pressed)} />;
  },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Save' });
    await expect(button).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(button);
    await expect(button).toHaveAttribute('aria-pressed', 'true');
  },
};

export const Disabled: Story = { args: { disabled: true } };
export const Loading: Story = { args: { loading: true } };

export const OnWine: Story = {
  args: { surface: 'wine' },
  parameters: { surface: 'wine' },
  render: (args) => (
    <div style={row}>
      <IconButton {...args} />
      <IconButton {...args} variant="secondary" />
      <IconButton {...args} variant="tertiary" />
      <IconButton {...args} variant="secondary" pressed />
    </div>
  ),
};

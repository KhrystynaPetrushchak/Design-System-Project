import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { iconNames } from '../../icons/paths';
import { Button } from './Button';

const meta = {
  title: 'Actions/Button',
  component: Button,
  args: { children: 'Add to basket', onClick: fn() },
  argTypes: {
    leadingIcon: { control: 'select', options: [undefined, ...iconNames] },
    trailingIcon: { control: 'select', options: [undefined, ...iconNames] },
  },
  parameters: {
    docs: {
      description: {
        component: `Triggers an action. Use it for actions; use **TextLink** to navigate.

**Anatomy:** container, optional leading icon or spinner, label, optional trailing icon.

**Use:** one primary per view. Keep labels to one to three words and let the button grow: Ukrainian labels are longer.

**Accessibility:** a native button, so Enter and Space work. Focus is a visible ring. Loading sets \`aria-busy\` and blocks repeat clicks.

**Responsive:** on mobile give it the full width of its container rather than wrapping the label.

**Tokens:** \`button/*\`. **Related:** IconButton, TextLink. **Limits:** no full-width prop; set the width from the layout.`,
      },
    },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  play: async ({ canvasElement, args }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Add to basket' });
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};
export const Secondary: Story = { args: { variant: 'secondary' } };
export const Tertiary: Story = { args: { variant: 'tertiary' } };

const row = { display: 'flex', flexWrap: 'wrap', gap: 'var(--tsvit-space-component-lg)' } as const;

export const Sizes: Story = {
  render: (args) => (
    <div style={{ ...row, alignItems: 'center' }}>
      <Button {...args} size="small" />
      <Button {...args} size="medium" />
      <Button {...args} size="large" />
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => (
    <div style={row}>
      <Button {...args} />
      <Button {...args} variant="secondary" />
      <Button {...args} variant="tertiary" />
    </div>
  ),
};

export const Loading: Story = {
  args: { loading: true },
  play: async ({ canvasElement, args }) => {
    const button = within(canvasElement).getByRole('button');
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute('aria-busy', 'true');
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const WithIcons: Story = { args: { leadingIcon: 'bag', trailingIcon: 'arrow-right' } };

export const OnWine: Story = {
  args: { surface: 'wine' },
  parameters: { surface: 'wine' },
  render: (args) => (
    <div style={row}>
      <Button {...args} />
      <Button {...args} variant="secondary" />
      <Button {...args} variant="tertiary" />
    </div>
  ),
};

export const LongUkrainianLabel: Story = {
  args: { children: 'Повідомити про наявність' },
  globals: { lang: 'uk' },
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { iconNames } from '../../icons/paths';
import { TextLink } from './TextLink';

const meta = {
  title: 'Actions/TextLink',
  component: TextLink,
  args: { children: 'Size guide', href: '#size-guide' },
  argTypes: { trailingIcon: { control: 'select', options: [undefined, ...iconNames] } },
  parameters: {
    docs: {
      description: {
        component: `Navigates somewhere. Use **Button** for actions that change something.

**Anatomy:** underlined label and optional trailing icon.

**Use:** say where the link goes; avoid "here" and "more".

**Accessibility:** underlined, so it is not marked by colour alone. A disabled link has no href and is announced as disabled.

**Responsive:** wraps with the text around it.

**Tokens:** \`link/*\`. **Related:** Button. **Limits:** the hit area is the text itself; keep links apart from each other on mobile.`,
      },
    },
  },
} satisfies Meta<typeof TextLink>;
export default meta;
type Story = StoryObj<typeof meta>;

const row = {
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: 'var(--tsvit-space-component-xl)',
} as const;

export const Default: Story = {};
export const Neutral: Story = { args: { variant: 'neutral' } };
export const WithIcon: Story = { args: { trailingIcon: 'arrow-right' } };

export const Sizes: Story = {
  render: (args) => (
    <div style={row}>
      <TextLink {...args} size="small" />
      <TextLink {...args} size="medium" />
      <TextLink {...args} size="large" />
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link');
    await expect(link).toHaveAttribute('aria-disabled', 'true');
    await expect(link).not.toHaveAttribute('href');
  },
};

export const OnWine: Story = {
  args: { surface: 'wine' },
  parameters: { surface: 'wine' },
  render: (args) => (
    <div style={row}>
      <TextLink {...args} />
      <TextLink {...args} variant="neutral" />
    </div>
  ),
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { useState } from 'react';
import { Button } from '../Button';
import { MenuItem } from './MenuItem';
import { MobileMenu } from './MobileMenu';
import { docs } from '../stories-kit';

const meta = {
  title: 'Navigation/MobileMenu',
  component: MobileMenu,
  parameters: {
    ...docs(`Navigation on phones.

**Anatomy:** logo, close, menu items, language.

**Use:** Opened from the header menu button.

**Accessibility:** A modal dialog: focus stays inside, Escape closes, focus returns.

**Responsive:** At most 344 wide, full height.

**Tokens:** nav/bar/*, color/bg/overlay. **Limits:** One level of sub-items.`),
  },
  args: { open: false, onClose: fn(), language: 'uk', children: null },
} satisfies Meta<typeof MobileMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

const Demo = (props: React.ComponentProps<typeof MobileMenu>) => {
  const [open, setOpen] = useState(false);
  const surface = props.surface ?? 'light';
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open menu</Button>
      <MobileMenu
        {...props}
        open={open}
        onClose={() => {
          setOpen(false);
          props.onClose();
        }}
      >
        <MenuItem
          size="large"
          surface={surface}
          subItems={
            <MenuItem size="large" surface={surface} href="#lace">
              Lace sets
            </MenuItem>
          }
        >
          Sets
        </MenuItem>
        <MenuItem size="large" surface={surface} href="#gift" selected>
          Gift certificate
        </MenuItem>
        <MenuItem size="large" surface={surface} href="#size">
          Size guide
        </MenuItem>
      </MobileMenu>
    </>
  );
};

export const Default: Story = {
  render: (args) => <Demo {...args} />,
  play: async ({ canvasElement, args }) => {
    const opener = within(canvasElement).getByRole('button', { name: 'Open menu' });
    await userEvent.click(opener);
    const dialog = within(canvasElement).getByRole('dialog');
    await expect(dialog).toBeVisible();
    await userEvent.click(within(dialog).getByRole('button', { name: 'Close menu' }));
    await expect(args.onClose).toHaveBeenCalled();
    await expect(opener).toHaveFocus();
    await userEvent.click(opener);
  },
};
export const OnWine: Story = { ...Default, args: { surface: 'wine' } };

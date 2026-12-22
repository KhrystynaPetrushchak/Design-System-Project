import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { useState } from 'react';
import { Button } from '../Button';
import { BasketDrawer } from './BasketDrawer';
import { docs } from '../stories-kit';

const meta = {
  title: 'Checkout/BasketDrawer',
  component: BasketDrawer,
  parameters: {
    ...docs(`The bag, over the page.

**Anatomy:** title, items, total, checkout button.

**Use:** Opened from the header bag button.

**Accessibility:** Native modal dialog named Your bag.

**Responsive:** Bottom sheet below 1024 wide, right drawer above.

**Tokens:** panel/*, overlay/*. **Limits:** Totals are calculated by the app.`),
  },
  args: {
    open: false,
    onClose: fn(),
    onCheckout: fn(),
    total: '2 000 UAH',
    items: [
      { id: '1', name: 'Black Flame', detail: 'Size M', price: '1 000 UAH' },
      { id: '2', name: 'Cherry', detail: 'Size S', price: '1 000 UAH' },
    ],
  },
} satisfies Meta<typeof BasketDrawer>;
export default meta;
type Story = StoryObj<typeof meta>;

const Demo = (props: React.ComponentProps<typeof BasketDrawer>) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open bag</Button>
      <BasketDrawer
        {...props}
        open={open}
        onClose={() => {
          setOpen(false);
          props.onClose();
        }}
      />
    </>
  );
};

export const Filled: Story = {
  render: (args) => <Demo {...args} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const opener = canvas.getByRole('button', { name: 'Open bag' });
    await userEvent.click(opener);
    const dialog = canvas.getByRole('dialog');
    await userEvent.click(within(dialog).getByRole('button', { name: 'Close' }));
    await expect(args.onClose).toHaveBeenCalled();
    await expect(opener).toHaveFocus();
    await userEvent.click(opener);
  },
};
export const Empty: Story = {
  args: { items: [] },
  render: (args) => <Demo {...args} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const opener = canvas.getByRole('button', { name: 'Open bag' });
    await userEvent.click(opener);
    const dialog = canvas.getByRole('dialog');
    await userEvent.click(within(dialog).getByRole('button', { name: 'Close' }));
    await expect(args.onClose).toHaveBeenCalled();
    await expect(opener).toHaveFocus();
    await userEvent.click(opener);
  },
};

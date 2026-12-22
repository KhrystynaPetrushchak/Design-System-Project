import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { useState } from 'react';
import { Button } from '../Button';
import { Dialog } from './Dialog';
import { docs } from '../stories-kit';

const meta = {
  title: 'Feedback/Dialog',
  component: Dialog,
  parameters: {
    ...docs(`A modal window for a size guide or a confirmation.

**Anatomy:** title, close, content, two buttons when confirming.

**Use:** Only when the user must look or decide now.

**Accessibility:** Native modal dialog: focus trapped, Escape closes, focus returns.

**Responsive:** Bottom sheet below 1024 wide, centred above.

**Tokens:** panel/*, overlay/*. **Limits:** The size table has no real measurements yet.`),
  },
  args: {
    open: false,
    onClose: fn(),
    title: 'Size guide',
    children: (
      <>
        <table style={{ width: '100%', textAlign: 'left' }}>
          <thead>
            <tr>
              <th scope="col">Size</th>
              <th scope="col">Bust</th>
              <th scope="col">Hips</th>
            </tr>
          </thead>
          <tbody>
            {['S', 'M', 'L'].map((size) => (
              <tr key={size}>
                <th scope="row">{size}</th>
                <td>to be added</td>
                <td>to be added</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>Not sure? Message us before you order.</p>
      </>
    ),
  },
} satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;

const Demo = (props: React.ComponentProps<typeof Dialog>) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Size guide</Button>
      <Dialog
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

export const SizeGuide: Story = {
  render: (args) => <Demo {...args} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const opener = canvas.getByRole('button', { name: 'Size guide' });
    await userEvent.click(opener);
    const dialog = canvas.getByRole('dialog');
    await userEvent.click(within(dialog).getByRole('button', { name: 'Close' }));
    await expect(args.onClose).toHaveBeenCalled();
    await expect(opener).toHaveFocus();
    await userEvent.click(opener);
  },
};
export const Confirm: Story = {
  args: {
    title: 'Remove this set?',
    children: 'Black Flame, size M, will be removed from your bag.',
    onConfirm: fn(),
  },
  render: (args) => <Demo {...args} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const opener = canvas.getByRole('button', { name: 'Size guide' });
    await userEvent.click(opener);
    const dialog = canvas.getByRole('dialog');
    await userEvent.click(within(dialog).getByRole('button', { name: 'Close' }));
    await expect(args.onClose).toHaveBeenCalled();
    await expect(opener).toHaveFocus();
    await userEvent.click(opener);
  },
};

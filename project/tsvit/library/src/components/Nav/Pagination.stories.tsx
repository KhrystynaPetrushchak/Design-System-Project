import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { useState } from 'react';
import { Pagination } from './Pagination';
import { docs } from '../stories-kit';

const meta = {
  title: 'Navigation/Pagination',
  component: Pagination,
  parameters: {
    ...docs(`Moves between pages of a list (PageNumber parts).

**Anatomy:** previous, numbers, next.

**Use:** Long product lists.

**Accessibility:** Buttons named Page N; the current one has aria-current.

**Responsive:** Wraps if needed; gaps keep it short.

**Tokens:** nav/item/*. **Limits:** Controlled: the app holds the page.`),
  },
  args: { page: 1, count: 9, onChange: fn() },
} satisfies Meta<typeof Pagination>;
export default meta;
type Story = StoryObj<typeof meta>;

const Demo = (props: React.ComponentProps<typeof Pagination>) => {
  const [page, setPage] = useState(props.page);
  return (
    <Pagination
      {...props}
      page={page}
      onChange={(next) => {
        setPage(next);
        props.onChange(next);
      }}
    />
  );
};

export const First: Story = {
  render: (args) => <Demo {...args} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', { name: 'Previous page' })).toBeDisabled();
    await userEvent.click(canvas.getByRole('button', { name: 'Next page' }));
    await expect(args.onChange).toHaveBeenCalledWith(2);
    await expect(canvas.getByRole('button', { name: 'Page 2' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  },
};
export const Middle: Story = { args: { page: 5 } };
export const Last: Story = { args: { page: 9 } };
export const Small: Story = { args: { size: 'small', count: 4 } };
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

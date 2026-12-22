import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Calendar } from './Calendar';
import { docs } from '../stories-kit';

const meta = {
  title: 'Inputs/Calendar',
  component: Calendar,
  parameters: docs(`Month view for a date or a range, made of DayCell buttons.

**Anatomy:** month header with arrows, weekday row, day grid.

**Use:** Unavailable days stay visible and muted.

**Accessibility:** Arrows move by day and week, Page Up and Down by month; days are read as full dates.

**Responsive:** Cells shrink to fit a 360 wide screen.

**Tokens:** option/*, panel/*, field/size/*. **Limits:** Week starts on Monday.`),
  args: { selected: new Date(2026, 11, 22), onSelect: fn() },
} satisfies Meta<typeof Calendar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: /22 December 2026/ }));
    await userEvent.keyboard('{ArrowRight}{Enter}');
    await expect(args.onSelect).toHaveBeenLastCalledWith(new Date(2026, 11, 23));
  },
};
export const Range: Story = {
  args: {
    mode: 'range',
    range: { start: new Date(2026, 11, 8), end: new Date(2026, 11, 16) },
  },
};
export const Limits: Story = { args: { min: new Date(2026, 11, 10) } };
export const Ukrainian: Story = { args: { locale: 'uk-UA' }, globals: { lang: 'uk' } };

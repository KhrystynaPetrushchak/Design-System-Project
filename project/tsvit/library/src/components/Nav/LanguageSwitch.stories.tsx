import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { LanguageSwitch } from './LanguageSwitch';
import { docs } from '../stories-kit';

const meta = {
  title: 'Navigation/LanguageSwitch',
  component: LanguageSwitch,
  parameters: {
    ...docs(`Switches Ukrainian and English.

**Anatomy:** two toggle buttons.

**Use:** In the header and the menu.

**Accessibility:** Each button names its language in that language and has aria-pressed.

**Responsive:** Fixed size.

**Tokens:** nav/item/*. **Limits:** It reports the choice; the app changes the page language.`),
  },
  args: { value: 'uk', onChange: fn() },
} satisfies Meta<typeof LanguageSwitch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: /English/ }));
    await expect(args.onChange).toHaveBeenCalledWith('en');
  },
};
export const Small: Story = { args: { size: 'small', value: 'en' } };
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Logo } from './Logo';
import { docs } from '../stories-kit';

const meta = {
  title: 'Navigation/Logo',
  component: Logo,
  parameters: {
    ...docs(`The brand mark.

**Anatomy:** file or text placeholder.

**Use:** Once per header, footer and menu.

**Accessibility:** Reads as TSVIT.

**Responsive:** Fixed height, width follows the file.

**Tokens:** color/text/*. **Limits:** The logo file is not in the public repository; pass it as src.`),
  },
  args: {},
} satisfies Meta<typeof Logo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Placeholder: Story = {};
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

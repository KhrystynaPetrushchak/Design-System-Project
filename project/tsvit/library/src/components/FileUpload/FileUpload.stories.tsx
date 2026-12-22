import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { FileItem } from './FileItem';
import { FileUpload } from './FileUpload';
import { Stack, docs } from '../stories-kit';

const meta = {
  title: 'Inputs/FileUpload',
  component: FileUpload,
  parameters: docs(`A drop zone with browse, and FileItem rows for chosen files.

**Anatomy:** zone with icon, title and limits; file rows with status.

**Use:** State accepted types and size. The limits are not decided yet.

**Accessibility:** The zone is a real file input; dragging is optional; statuses are in words.

**Responsive:** Fills its container.

**Tokens:** field/*. **Limits:** Uploading itself belongs to the app.`),
  args: {
    helperText: 'JPG or PNG, up to 10 MB (proposed)',
    accept: 'image/jpeg,image/png',
    onFiles: fn(),
  },
  render: (args) => (
    <Stack>
      <FileUpload {...args} />
    </Stack>
  ),
} satisfies Meta<typeof FileUpload>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const file = new File(['x'], 'photo.jpg', { type: 'image/jpeg' });
    await userEvent.upload(within(canvasElement).getByLabelText(/Drop a photo/), file);
    await expect(args.onFiles).toHaveBeenCalledWith([file]);
  },
};
export const WithError: Story = { args: { error: 'Use a JPG or PNG under 10 MB' } };
export const Disabled: Story = { args: { disabled: true } };
export const Files: Story = {
  render: () => (
    <Stack>
      <FileItem name="photo.jpg" status="uploading" detail="uploading" />
      <FileItem name="photo.jpg" status="uploaded" detail="2.4 MB" onRemove={fn()} />
      <FileItem name="photo.heic" status="error" detail="not supported" onRemove={fn()} />
    </Stack>
  ),
};
export const OnWine: Story = { args: { surface: 'wine' }, parameters: { surface: 'wine' } };

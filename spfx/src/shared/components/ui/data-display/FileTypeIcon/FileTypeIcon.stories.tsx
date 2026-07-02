import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { FileTypeIcon } from './FileTypeIcon';

const meta: Meta<typeof FileTypeIcon> = {
  title: 'UI/Data Display/FileTypeIcon',
  component: FileTypeIcon,
};
export default meta;

type Story = StoryObj<typeof FileTypeIcon>;

export const Word: Story = { args: { type: 'word', label: 'Word document' } };
export const Excel: Story = { args: { type: 'excel', label: 'Excel workbook' } };
export const Powerpoint: Story = { args: { type: 'powerpoint', label: 'PowerPoint presentation' } };
export const Pdf: Story = { args: { type: 'pdf', label: 'PDF document' } };
export const OneNote: Story = { args: { type: 'onenote', label: 'OneNote notebook' } };
export const Visio: Story = { args: { type: 'visio', label: 'Visio diagram' } };
export const Image: Story = { args: { type: 'image', label: 'Image file' } };
export const Video: Story = { args: { type: 'video', label: 'Video file' } };
export const Folder: Story = { args: { type: 'folder', label: 'Folder' } };
export const Generic: Story = { args: { type: 'generic', label: 'File' } };

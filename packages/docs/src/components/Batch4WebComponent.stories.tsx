import { useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import type { FtBottomSheet } from '@ft/web-components';
import '@ft/web-components';

const meta: Meta = {
  title: 'Components/Dates & Files/Web Component',
  id: 'components-dates-files-web-component',
  parameters: { a11y: { test: 'error' } },
};
export default meta;
type Story = StoryObj;

export const CalendarStory: Story = {
  name: 'Calendar',
  render: () => <ft-calendar month="2026-06" value="2026-06-15" />,
};

export const DatePickerStory: Story = {
  name: 'Date Picker',
  render: () => (
    <div style={{ width: 320 }}>
      <ft-date-picker label="Date" value="2026-06-15" helper="MM / DD / YYYY" />
    </div>
  ),
};

export const DatePickerDisabled: Story = {
  name: 'Date Picker · Disabled',
  render: () => (
    <div style={{ width: 320 }}>
      <ft-date-picker label="Date" helper="Unavailable" disabled />
    </div>
  ),
};

export const BottomSheetStory: Story = {
  name: 'Bottom Sheet',
  render: () => {
    const ref = useRef<FtBottomSheet | null>(null);
    const [, force] = useState(0);
    return (
      <>
        <ft-button
          label="Open bottom sheet"
          onClick={() => {
            if (ref.current) ref.current.open = true;
            force((n) => n + 1);
          }}
        />
        <ft-bottom-sheet
          ref={ref as unknown as import('react').Ref<HTMLElement>}
          heading="Transfer money"
        >
          Choose an account to transfer from.
          <ft-button slot="actions" label="Continue" />
          <ft-button slot="actions" variant="secondary" label="Cancel" />
        </ft-bottom-sheet>
      </>
    );
  },
};

export const FileUploaderStory: Story = {
  name: 'File Uploader',
  render: () => (
    <div style={{ width: 440 }}>
      <ft-file-uploader accept="image/png,image/jpeg,application/pdf" multiple />
    </div>
  ),
};

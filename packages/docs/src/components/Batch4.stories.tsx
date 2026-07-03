import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Calendar, DatePicker, BottomSheet, FileUploader, Button } from '@ft/react';

const meta: Meta = {
  title: 'Components/Dates & Files/React',
  id: 'components-dates-files',
  parameters: { a11y: { test: 'error' } },
};
export default meta;
type Story = StoryObj;

export const CalendarStory: Story = {
  name: 'Calendar',
  render: () => {
    const [value, setValue] = useState('2026-06-15');
    return <Calendar month="2026-06" value={value} onChange={setValue} />;
  },
};

export const DatePickerStory: Story = {
  name: 'Date Picker',
  render: () => {
    const [value, setValue] = useState<string | undefined>();
    return (
      <div className="w-80">
        <DatePicker label="Date" value={value} helper="MM / DD / YYYY" onChange={setValue} />
      </div>
    );
  },
};

export const DatePickerDisabled: Story = {
  name: 'Date Picker · Disabled',
  render: () => (
    <div className="w-80">
      <DatePicker label="Date" disabled helper="Unavailable" />
    </div>
  ),
};

export const BottomSheetStory: Story = {
  name: 'Bottom Sheet',
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button label="Open bottom sheet" onClick={() => setOpen(true)} />
        <BottomSheet
          open={open}
          title="Transfer money"
          onClose={() => setOpen(false)}
          footer={
            <>
              <Button label="Continue" onClick={() => setOpen(false)} />
              <Button variant="secondary" label="Cancel" onClick={() => setOpen(false)} />
            </>
          }
        >
          Choose an account to transfer from.
        </BottomSheet>
      </>
    );
  },
};

export const FileUploaderStory: Story = {
  name: 'File Uploader',
  render: () => {
    const [names, setNames] = useState<string[]>([]);
    return (
      <div className="w-[440px]">
        <FileUploader
          accept="image/png,image/jpeg,application/pdf"
          multiple
          onFiles={(files) => setNames(files.map((f) => f.name))}
        />
        {names.length ? (
          <p className="mt-2 text-body-small text-fg-secondary">Selected: {names.join(', ')}</p>
        ) : null}
      </div>
    );
  },
};

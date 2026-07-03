// Figma Code Connect for Calendar (85:143), Date Picker (73:95), Bottom Sheet (80:122),
// File Uploader (96:258).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { Calendar } from './Calendar.js';
import { DatePicker } from './DatePicker.js';
import { BottomSheet } from './BottomSheet.js';
import { FileUploader } from './FileUploader.js';
import { Button } from './Button.js';

const BASE = 'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System';

figma.connect(Calendar, `${BASE}?node-id=85-143`, {
  example: () => <Calendar value="2026-06-15" />,
});

figma.connect(DatePicker, `${BASE}?node-id=73-95`, {
  props: {
    label: figma.string('Label'),
    value: figma.string('Value'),
    helper: figma.string('Helper'),
    disabled: figma.enum('State', { Disabled: true, Default: false, Filled: false }),
  },
  example: ({ label, value, helper, disabled }) => (
    <DatePicker label={label} value={value} helper={helper} disabled={disabled} />
  ),
});

figma.connect(BottomSheet, `${BASE}?node-id=80-122`, {
  props: { title: figma.string('Title'), body: figma.string('Body') },
  example: ({ title, body }) => (
    <BottomSheet open title={title} footer={<Button label="Confirm" />}>
      {body}
    </BottomSheet>
  ),
});

figma.connect(FileUploader, `${BASE}?node-id=96-258`, {
  example: () => <FileUploader label="Drag & drop, or browse" hint="PNG, JPG, or PDF" />,
});

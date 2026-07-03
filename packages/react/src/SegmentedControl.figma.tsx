// Figma Code Connect mapping for Segmented Control (node 85:241).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { SegmentedControl } from './SegmentedControl.js';

figma.connect(
  SegmentedControl,
  'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System?node-id=85-241',
  {
    example: () => (
      <SegmentedControl
        aria-label="Range"
        value="week"
        options={[
          { label: 'Day', value: 'day' },
          { label: 'Week', value: 'week' },
          { label: 'Month', value: 'month' },
        ]}
      />
    ),
  },
);

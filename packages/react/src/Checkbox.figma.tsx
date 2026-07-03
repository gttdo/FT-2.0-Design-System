// Figma Code Connect mapping for Checkbox (component set node 28:32).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { Checkbox } from './Checkbox.js';

figma.connect(
  Checkbox,
  'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System?node-id=28-32',
  {
    props: {
      label: figma.string('Label'),
      selected: figma.enum('Selected', {
        Unchecked: false,
        Checked: true,
        Indeterminate: 'indeterminate',
      }),
      state: figma.enum('State', {
        Default: 'default',
        Disabled: 'disabled',
        Focus: 'focus',
      }),
    },
    example: ({ label, selected, state }) => (
      <Checkbox label={label} selected={selected} state={state} />
    ),
  },
);

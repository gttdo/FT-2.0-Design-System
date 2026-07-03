// Figma Code Connect mapping for Radio (component set node 33:30).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { Radio } from './Radio.js';

figma.connect(
  Radio,
  'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System?node-id=33-30',
  {
    props: {
      label: figma.string('Label'),
      selected: figma.enum('Selected', { Selected: true, Unselected: false }),
      state: figma.enum('State', { Default: 'default', Disabled: 'disabled', Focus: 'focus' }),
    },
    example: ({ label, selected, state }) => (
      <Radio label={label} selected={selected} state={state} />
    ),
  },
);

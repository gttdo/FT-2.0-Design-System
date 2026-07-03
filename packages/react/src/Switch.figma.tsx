// Figma Code Connect mapping for Switch (component set node 35:36).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { Switch } from './Switch.js';

figma.connect(
  Switch,
  'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System?node-id=35-36',
  {
    props: {
      label: figma.string('Label'),
      value: figma.enum('Value', { On: true, Off: false }),
      state: figma.enum('State', { Default: 'default', Disabled: 'disabled', Focus: 'focus' }),
    },
    example: ({ label, value, state }) => <Switch label={label} value={value} state={state} />,
  },
);

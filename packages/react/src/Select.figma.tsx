// Figma Code Connect mapping for Select (component set node 58:39).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { Select } from './Select.js';

figma.connect(
  Select,
  'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System?node-id=58-39',
  {
    props: {
      label: figma.string('Label'),
      value: figma.string('Value'),
      helper: figma.string('Helper'),
      showHelper: figma.boolean('Show Helper'),
      required: figma.boolean('Required'),
      state: figma.enum('State', {
        Default: 'default',
        Focus: 'focus',
        Filled: 'filled',
        Error: 'error',
        Success: 'success',
        Disabled: 'disabled',
      }),
    },
    example: ({ label, helper, showHelper, required, state }) => (
      <Select
        label={label}
        helper={helper}
        showHelper={showHelper}
        required={required}
        state={state}
      >
        <option>Everyday Checking</option>
      </Select>
    ),
  },
);

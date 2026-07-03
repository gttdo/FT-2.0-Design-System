// Figma Code Connect mapping for Text Field (component set node 30:39).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { TextField } from './TextField.js';

figma.connect(
  TextField,
  'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System?node-id=30-39',
  {
    props: {
      label: figma.string('Label'),
      value: figma.string('Value'),
      helper: figma.string('Helper'),
      showLeadingIcon: figma.boolean('Show Leading Icon'),
      leadingIcon: figma.instance('Leading Icon'),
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
    example: ({
      label,
      value,
      helper,
      showLeadingIcon,
      leadingIcon,
      showHelper,
      required,
      state,
    }) => (
      <TextField
        label={label}
        value={value}
        helper={helper}
        showLeadingIcon={showLeadingIcon}
        leadingIcon={leadingIcon}
        showHelper={showHelper}
        required={required}
        state={state}
      />
    ),
  },
);

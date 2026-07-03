// Figma Code Connect mapping for Chip (component set node 37:29).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { Chip } from './Chip.js';

figma.connect(
  Chip,
  'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System?node-id=37-29',
  {
    props: {
      label: figma.string('Label'),
      showIcon: figma.boolean('Show Icon'),
      icon: figma.instance('Icon'),
      selected: figma.enum('Selected', { Selected: true, Unselected: false }),
      state: figma.enum('State', { Default: 'default', Disabled: 'disabled', Focus: 'focus' }),
    },
    example: ({ label, showIcon, icon, selected, state }) => (
      <Chip label={label} showIcon={showIcon} icon={icon} selected={selected} state={state} />
    ),
  },
);

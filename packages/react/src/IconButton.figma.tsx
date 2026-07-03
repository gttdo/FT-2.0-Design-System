// Figma Code Connect mapping for Icon Button (component set node 44:74).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { IconButton } from './IconButton.js';

figma.connect(
  IconButton,
  'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System?node-id=44-74',
  {
    props: {
      icon: figma.instance('Icon'),
      // Figma "Style" → `variant` (React reserves the `style` DOM attribute).
      variant: figma.enum('Style', {
        Primary: 'primary',
        Secondary: 'secondary',
        Ghost: 'ghost',
      }),
      state: figma.enum('State', { Default: 'default', Disabled: 'disabled', Focus: 'focus' }),
    },
    example: ({ icon, variant, state }) => (
      <IconButton aria-label="Action" icon={icon} variant={variant} state={state} />
    ),
  },
);

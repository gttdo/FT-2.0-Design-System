// Figma Code Connect mapping for Button (component set node 22:59).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { Button } from './Button.js';

figma.connect(
  Button,
  'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System?node-id=22-59',
  {
    props: {
      label: figma.string('Label'),
      showIcon: figma.boolean('Show Icon'),
      icon: figma.instance('Icon'),
      size: figma.enum('Size', { Medium: 'medium', Small: 'small' }),
      // Figma "Style" → `variant` (React reserves the `style` DOM attribute).
      variant: figma.enum('Style', {
        Primary: 'primary',
        Secondary: 'secondary',
        Ghost: 'ghost',
      }),
      state: figma.enum('State', {
        Default: 'default',
        Hover: 'hover',
        Disabled: 'disabled',
        Focus: 'focus',
      }),
    },
    example: ({ label, showIcon, icon, size, variant, state }) => (
      <Button
        size={size}
        variant={variant}
        state={state}
        showIcon={showIcon}
        icon={icon}
        label={label}
      />
    ),
  },
);

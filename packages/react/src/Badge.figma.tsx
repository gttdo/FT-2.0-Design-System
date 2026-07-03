// Figma Code Connect mapping for Badge (component set node 24:24).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { Badge } from './Badge.js';

figma.connect(
  Badge,
  'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System?node-id=24-24',
  {
    props: {
      label: figma.string('Label'),
      showIcon: figma.boolean('Show Icon'),
      icon: figma.instance('Icon'),
      type: figma.enum('Type', {
        Neutral: 'neutral',
        Success: 'success',
        Error: 'error',
        Warning: 'warning',
        Info: 'info',
      }),
      emphasis: figma.enum('Emphasis', { Subtle: 'subtle', Solid: 'solid' }),
    },
    example: ({ label, showIcon, icon, type, emphasis }) => (
      <Badge label={label} showIcon={showIcon} icon={icon} type={type} emphasis={emphasis} />
    ),
  },
);

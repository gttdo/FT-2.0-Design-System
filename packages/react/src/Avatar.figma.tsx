// Figma Code Connect mapping for Avatar (component set node 39:37).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { Avatar } from './Avatar.js';

figma.connect(
  Avatar,
  'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System?node-id=39-37',
  {
    props: {
      initials: figma.string('Initials'),
      type: figma.enum('Type', { Initials: 'initials', Icon: 'icon' }),
      size: figma.enum('Size', { Small: 'small', Medium: 'medium', Large: 'large' }),
    },
    example: ({ initials, type, size }) => <Avatar initials={initials} type={type} size={size} />,
  },
);

// Figma Code Connect mapping for Progress Indicator (component set node 46:31).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { Progress } from './Progress.js';

figma.connect(
  Progress,
  'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System?node-id=46-31',
  {
    props: {
      type: figma.enum('Type', { Linear: 'linear', Circular: 'circular' }),
    },
    example: ({ type }) => <Progress type={type} value={60} aria-label="Loading" />,
  },
);

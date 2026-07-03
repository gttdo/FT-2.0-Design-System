// Figma Code Connect mapping for Status Dot (component set node 47:84).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { StatusDot } from './StatusDot.js';

figma.connect(
  StatusDot,
  'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System?node-id=47-84',
  {
    props: {
      type: figma.enum('Type', {
        Neutral: 'neutral',
        Success: 'success',
        Error: 'error',
        Warning: 'warning',
        Info: 'info',
      }),
    },
    example: ({ type }) => <StatusDot type={type} label="Status" />,
  },
);

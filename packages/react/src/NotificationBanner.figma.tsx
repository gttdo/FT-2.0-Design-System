// Figma Code Connect mapping for Notification Banner (component set node 62:59).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { NotificationBanner } from './NotificationBanner.js';

figma.connect(
  NotificationBanner,
  'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System?node-id=62-59',
  {
    props: {
      message: figma.string('Message'),
      type: figma.enum('Type', {
        Info: 'info',
        Success: 'success',
        Warning: 'warning',
        Error: 'error',
      }),
    },
    example: ({ message, type }) => <NotificationBanner type={type} message={message} />,
  },
);

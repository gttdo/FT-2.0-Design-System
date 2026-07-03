// Figma Code Connect mapping for Slider (component set node 43:33).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { Slider } from './Slider.js';

figma.connect(
  Slider,
  'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System?node-id=43-33',
  {
    props: {
      state: figma.enum('State', { Default: 'default', Disabled: 'disabled' }),
    },
    example: ({ state }) => <Slider value={60} state={state} aria-label="Value" />,
  },
);

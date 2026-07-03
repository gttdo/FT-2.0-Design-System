import type { Preview } from '@storybook/react';
import { withThemeByDataAttribute } from '@storybook/addon-themes';

// The single token contract. Dark is :root; [data-theme="light"] flips the variables.
import '@ft/tokens/css';
// Tailwind layer (base/components/utilities) so React components' --ft-* utilities resolve.
import './tailwind.css';

const preview: Preview = {
  parameters: {
    layout: 'fullscreen',
    controls: {
      matchers: { color: /(background|color)$/i, date: /Date$/i },
    },
    options: {
      storySort: {
        order: ['Introduction', 'Foundations', ['Colors', 'Typography', 'Spacing'], 'Components'],
      },
    },
  },
  decorators: [
    // Toolbar toggle: Dark (default) / Light — flips data-theme on the preview root.
    withThemeByDataAttribute({
      themes: { Dark: 'dark', Light: 'light' },
      defaultTheme: 'Dark',
      attributeName: 'data-theme',
    }),
    // Paint the canvas with themed tokens so every story shows on-brand surfaces.
    (Story) => (
      <div
        style={{
          background: 'var(--ft-bg-canvas)',
          color: 'var(--ft-text-primary)',
          minHeight: '100vh',
          padding: 'var(--ft-space-6)',
          fontFamily: 'var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif',
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export default preview;

// NOTE: keep this file a *script* (no top-level import/export) so the ambient module
// declarations below stay global.

// Side-effect CSS imports (Vite handles these at runtime; TS just needs the declaration).
declare module '*.css';
declare module '@ft/tokens/css';

// Allow the <ft-button> web component in JSX (used by its Storybook story).
declare namespace JSX {
  interface IntrinsicElements {
    'ft-button': {
      size?: 'medium' | 'small';
      variant?: 'primary' | 'secondary' | 'ghost';
      state?: 'default' | 'hover' | 'disabled' | 'focus';
      label?: string;
      'show-icon'?: '';
      children?: unknown;
    };
  }
}

import { create } from '@storybook/theming';

// First Tech "1" mark — INTERIM RECREATION (the official asset is not in the Figma file, and the
// pasted image can't be written to disk from here). Replace `svg` below with the official brand SVG
// when available; nothing else needs to change. Rendered as a data URI so the manager needs no asset
// pipeline.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <rect x="24" y="24" width="72" height="72" rx="18" transform="rotate(45 60 60)" fill="#0a0b0d"/>
  <path d="M50 44 L72 34 L72 84 L61 84 L61 49 L54 52 Z" fill="#ffffff"/>
  <rect x="47" y="84" width="34" height="9" fill="#ffffff"/>
</svg>`;

const brandImage = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

export default create({
  base: 'light',
  brandTitle: 'First Tech 2.0 — Design System',
  brandUrl: 'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System',
  brandImage,
  brandTarget: '_blank',

  // First Tech accent (teal/500) on the light chrome.
  colorPrimary: '#16b8a6',
  colorSecondary: '#0e8073',
  appBg: '#f4f6f8',
  appContentBg: '#ffffff',
  barSelectedColor: '#0e8073',
  fontBase: 'Roboto, ui-sans-serif, system-ui, sans-serif',
});

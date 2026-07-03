import { create } from '@storybook/theming';

// Official First Tech monogram, tinted with the brand teal for the light manager chrome. Rendered as a
// data URI so the manager needs no asset pipeline. The same mark (via `currentColor`) is available to
// stories through `src/FtLogo.tsx`.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 141 157" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M76.416 0.840936C72.619 2.90294 3.775 72.2039 1.848 75.9039C-0.616 80.6359 -0.616 86.7509 1.848 91.4839C2.91 93.5239 17.535 108.916 34.348 125.688L64.916 156.182V118.339C64.916 85.3849 64.705 80.0509 63.281 77.0509C61.065 72.3809 57.376 70.7029 49.216 70.6509L42.416 70.6079L63.666 49.7669L84.916 28.9249L84.91 19.0599C84.904 7.83994 85.739 2.30694 83 0.840941C80.74 -0.369059 77.5 -0.187912 76.416 0.840936ZM84.891 32.2589C84.305 33.7999 83.922 54.2579 83.931 83.5089C83.946 133.692 84.172 136.734 87.942 137.461C88.767 137.619 100.345 126.786 114.167 112.923L138.916 88.1019C138.916 88.1019 140.5 86.3121 140.5 83.3121C140.5 80.3121 138.916 78.3639 138.916 78.3639L114.711 54.0289C89.275 28.4559 86.976 26.7769 84.891 32.2589Z" fill="#0e8073"/></svg>`;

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

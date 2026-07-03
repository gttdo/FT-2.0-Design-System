import ftPreset from '@ft/tokens/tailwind';

/** @type {import('tailwindcss').Config} */
export default {
  presets: [ftPreset],
  content: ['./src/**/*.{ts,tsx,mdx}', './.storybook/**/*.{ts,tsx}', '../react/src/**/*.{ts,tsx}'],
};

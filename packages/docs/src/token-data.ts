// Derives display groups from the published token maps so the docs never drift from @ft/tokens.
import { dark, light } from '@ft/tokens';

const names = Object.keys(dark);

const startsWith = (prefix: string) => names.filter((n) => n.startsWith(prefix)).sort();

/** Live per-theme value for a token name (Dark is canonical; Light falls back to Dark). */
export const value = (name: string, theme: 'dark' | 'light') =>
  (theme === 'light' ? light[name] : dark[name]) ?? dark[name] ?? '';

/** True when a token has a verified Light override distinct from Dark. */
export const hasLightOverride = (name: string) =>
  light[name] !== undefined && light[name] !== dark[name];

export const colorGroups: Array<{ title: string; tokens: string[] }> = [
  { title: 'Background', tokens: startsWith('--ft-bg-') },
  { title: 'Text', tokens: startsWith('--ft-text-') },
  { title: 'Border', tokens: startsWith('--ft-border-') },
  { title: 'Accent', tokens: startsWith('--ft-accent-') },
  { title: 'Status', tokens: startsWith('--ft-status-') },
  { title: 'Focus', tokens: startsWith('--ft-focus-') },
  { title: 'Brand', tokens: startsWith('--ft-brand-') },
];

const RAMPS = ['neutral', 'teal', 'green', 'blue', 'lime', 'red', 'amber'];
export const primitiveGroups = RAMPS.map((ramp) => ({
  title: ramp,
  tokens: startsWith(`--ft-${ramp}-`),
})).filter((g) => g.tokens.length > 0);

/** Type styles, e.g. "body-medium", derived from the font-size tokens. */
export const typeStyles = names
  .filter((n) => n.startsWith('--ft-font-size-'))
  .map((n) => n.replace('--ft-font-size-', ''));

export const typeVar = (style: string): Record<string, string> => ({
  fontFamily: 'var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif',
  fontSize: `var(--ft-font-size-${style})`,
  lineHeight: `var(--ft-font-line-height-${style})`,
  fontWeight: `var(--ft-font-weight-${style})`,
  letterSpacing: `var(--ft-font-letter-spacing-${style})`,
});

export const spaceSteps = names
  .filter((n) => /^--ft-space-\d+$/.test(n))
  .sort((a, b) => Number(a.replace('--ft-space-', '')) - Number(b.replace('--ft-space-', '')));

export const radiusSteps = startsWith('--ft-radius-');
export const elevationSteps = startsWith('--ft-elevation-');

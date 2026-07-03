import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { dark, light } from '../dist/index.js';

const here = dirname(fileURLToPath(import.meta.url));
const css = readFileSync(join(here, '..', 'dist', 'css', 'tokens.css'), 'utf8');

const rootBlock = css.slice(css.indexOf(':root {'), css.indexOf("[data-theme='light']"));
const lightBlock = css.slice(css.indexOf("[data-theme='light']"));

describe('theming: Dark (:root) vs Light — all values Figma-verified (Plugin API, both modes)', () => {
  // [token, dark hex, light hex] — resolved values.
  const verifiedPairs: Array<[string, string, string]> = [
    ['--ft-accent-default', '#16b8a6', '#0b7065'], // teal/500 -> teal/800
    ['--ft-text-on-accent', '#0a0b0d', '#ffffff'], // neutral/950 -> neutral/0
    ['--ft-bg-canvas', '#0a0b0d', '#ffffff'],
    ['--ft-status-error', '#e5484d', '#b4373b'], // red/500 -> red/700 (was unresolved before)
    ['--ft-status-warning', '#f5a623', '#996205'], // amber/500 -> custom darker amber
    ['--ft-focus-ring', '#5fd6c7', '#0e8073'], // teal/300 -> teal/700
    ['--ft-border-strong', '#3b424b', '#aeb6bf'], // neutral/600 -> neutral/300
  ];

  it.each(verifiedPairs)('%s resolves per mode in the JS maps', (name, d, l) => {
    expect(dark[name]).toBe(d);
    expect(light[name]).toBe(l);
  });

  it('every semantic token has a Light value (no gaps, nothing guessed)', () => {
    const semanticNames = Object.keys(dark).filter((n) =>
      /^--ft-(bg|text|border|accent|status|focus|brand)-/.test(n),
    );
    expect(semanticNames).toHaveLength(28);
    for (const n of semanticNames) expect(light[n], n).toBeTruthy();
  });
});

describe('two-tier: semantic tokens reference primitives via var() where they alias one', () => {
  it(':root aliases primitives', () => {
    expect(rootBlock).toContain('--ft-bg-canvas: var(--ft-neutral-950);');
    expect(rootBlock).toContain('--ft-accent-default: var(--ft-teal-500);');
    expect(rootBlock).toContain('--ft-status-error: var(--ft-red-500);');
  });

  it('the Light block re-points the alias', () => {
    expect(lightBlock).toContain('--ft-bg-canvas: var(--ft-neutral-0);');
    expect(lightBlock).toContain('--ft-status-error: var(--ft-red-700);');
    expect(lightBlock).toContain('--ft-accent-default: var(--ft-teal-800);');
  });

  it('raw (non-aliased) semantics emit a literal hex in both modes', () => {
    expect(rootBlock).toContain('--ft-accent-subtle: #142d2e;');
    expect(lightBlock).toContain('--ft-accent-subtle: #d5eded;');
    expect(lightBlock).toContain('--ft-accent-hover: #0a6157;');
  });

  it('the hidden teal/800 primitive is emitted so accent/default Light can reference it', () => {
    expect(rootBlock).toContain('--ft-teal-800: #0b7065;');
  });
});

describe('mode-invariant tokens are not overridden in Light', () => {
  it('brand/gradient-* are identical across modes → excluded from the Light block', () => {
    for (const n of ['--ft-brand-gradient-1', '--ft-brand-gradient-4']) {
      expect(light[n]).toBe(dark[n]);
      expect(lightBlock).not.toContain(`${n}:`);
    }
  });

  it('spacing and radius are mode-invariant', () => {
    expect(dark['--ft-space-4']).toBe('16px');
    expect(light['--ft-space-4']).toBe('16px');
    expect(lightBlock).not.toContain('--ft-space-4:');
    expect(lightBlock).not.toContain('--ft-radius-md:');
  });

  it('emits exactly 24 Light overrides', () => {
    const overrides =
      lightBlock.match(/--ft-[a-z0-9-]+: (var\(--ft-[a-z0-9-]+\)|#[0-9a-f]{6,8});/g) ?? [];
    expect(overrides).toHaveLength(24);
  });
});

describe('completeness: full contract emitted in Dark', () => {
  it('emits the Roboto type ramp', () => {
    expect(dark['--ft-font-family-base']).toBe('Roboto');
    expect(dark['--ft-font-size-body-medium']).toBe('16px');
    expect(dark['--ft-font-line-height-body-medium']).toBe('24px');
    expect(dark['--ft-font-weight-display-large']).toBe('900');
  });

  it('includes space/0 and the full radius scale', () => {
    expect(dark['--ft-space-0']).toBe('0px');
    expect(dark['--ft-radius-full']).toBe('999px');
  });
});

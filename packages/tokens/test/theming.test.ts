import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { dark, light } from '../dist/index.js';

const here = dirname(fileURLToPath(import.meta.url));
const css = readFileSync(join(here, '..', 'dist', 'css', 'tokens.css'), 'utf8');

// Split the generated CSS into its two theme blocks so we can assert per-mode values.
const rootBlock = css.slice(css.indexOf(':root {'), css.indexOf("[data-theme='light']"));
const lightBlock = css.slice(css.indexOf("[data-theme='light']"));

describe('theming: Dark (:root) vs Light ([data-theme="light"])', () => {
  // These pairs are Figma-verified (nodes 228:69 Dark / 228:89 Light, Colors 4:5).
  const verifiedPairs: Array<[string, string, string]> = [
    ['--ft-accent-default', '#16b8a6', '#0b7065'],
    ['--ft-text-on-accent', '#0a0b0d', '#ffffff'],
    ['--ft-bg-canvas', '#0a0b0d', '#ffffff'],
    ['--ft-bg-surface', '#14171b', '#f4f6f8'],
    ['--ft-status-warning', '#f5a623', '#996205'],
  ];

  it.each(verifiedPairs)('%s resolves per mode', (name, darkVal, lightVal) => {
    // CSS: Dark in :root, Light override present.
    expect(rootBlock).toContain(`${name}: ${darkVal};`);
    expect(lightBlock).toContain(`${name}: ${lightVal};`);
    // JS maps agree.
    expect(dark[name]).toBe(darkVal);
    expect(light[name]).toBe(lightVal);
  });

  it('spacing and radius are mode-invariant (not overridden in Light)', () => {
    expect(dark['--ft-space-4']).toBe('16px');
    expect(light['--ft-space-4']).toBe('16px');
    expect(lightBlock).not.toContain('--ft-space-4:');
    expect(lightBlock).not.toContain('--ft-radius-md:');
  });
});

describe('coverage guardrail: unverified Light tokens fall back to Dark (never guessed)', () => {
  // status/error has no verified Light value (see COVERAGE.md) — must NOT be emitted as an override.
  it('omits unresolved Light tokens from the Light block', () => {
    expect(lightBlock).not.toMatch(/^\s*--ft-status-error: #/m);
    expect(lightBlock).not.toMatch(/^\s*--ft-focus-ring: #/m);
  });

  it('unresolved Light token inherits the Dark value in the JS map', () => {
    expect(light['--ft-status-error']).toBe(dark['--ft-status-error']);
    expect(light['--ft-focus-ring']).toBe(dark['--ft-focus-ring']);
  });

  it('exactly 17 verified Light overrides are present', () => {
    const overrides = lightBlock.match(/--ft-[a-z0-9-]+: #[0-9a-f]{6};/g) ?? [];
    expect(overrides).toHaveLength(17);
  });
});

describe('completeness: the full semantic + type contract is emitted in Dark', () => {
  it('has all 28 semantic tokens in :root', () => {
    for (const name of [
      '--ft-bg-canvas',
      '--ft-bg-surface',
      '--ft-bg-surface-raised',
      '--ft-bg-inverse',
      '--ft-border-subtle',
      '--ft-border-default',
      '--ft-border-strong',
      '--ft-text-primary',
      '--ft-text-secondary',
      '--ft-text-tertiary',
      '--ft-text-on-accent',
      '--ft-accent-default',
      '--ft-accent-hover',
      '--ft-accent-pressed',
      '--ft-accent-subtle',
      '--ft-status-success',
      '--ft-status-success-subtle',
      '--ft-status-error',
      '--ft-status-error-subtle',
      '--ft-status-warning',
      '--ft-status-warning-subtle',
      '--ft-status-info',
      '--ft-status-info-subtle',
      '--ft-focus-ring',
      '--ft-brand-gradient-1',
      '--ft-brand-gradient-2',
      '--ft-brand-gradient-3',
      '--ft-brand-gradient-4',
    ]) {
      expect(rootBlock, name).toContain(`${name}:`);
    }
  });

  it('emits the Roboto type ramp (size + line-height + weight for a sample style)', () => {
    expect(dark['--ft-font-family-base']).toBe('Roboto');
    expect(dark['--ft-font-size-body-medium']).toBe('16px');
    expect(dark['--ft-font-line-height-body-medium']).toBe('24px');
    expect(dark['--ft-font-weight-display-large']).toBe('900');
  });
});

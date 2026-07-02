// FT 2.0 token build.
//
// Single source of truth: figma-extract.json (interim Figma MCP node-crawl).
// Engine: Style Dictionary v4. Structured to add native (iOS/Android) platforms later.
//
// Outputs (dist/):
//   css/tokens.css      :root (Dark, default) + [data-theme="light"] overrides
//   tailwind-preset.js  theme.extend mapping --ft-* via var()
//   index.js / .d.ts    programmatic tokens (nested) + flat theme maps
//   tokens.json         nested tokens + per-mode maps
//
// Golden rule: only Figma-verified values are emitted. Light tokens without a verified
// value (see COVERAGE.md) are OMITTED from the Light block so they visibly fall back to
// Dark rather than shipping a guessed color.

import StyleDictionary from 'style-dictionary';
import { readFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const extract = JSON.parse(readFileSync(join(__dirname, 'figma-extract.json'), 'utf8'));

const PREFIX = 'ft';
const px = (n) => `${n}px`;
/** Replicates Style Dictionary's name/kebab output: prefix + path joined by "-". */
const varName = (...segments) => `${PREFIX}-${segments.join('-')}`;

// ---------------------------------------------------------------------------
// 1. Build the Style Dictionary source tree (Dark is canonical).
//    Paths are authored so name/kebab yields the exact --ft-* names from Figma.
// ---------------------------------------------------------------------------

const sdTokens = { space: {}, radius: {}, elevation: {}, font: {} };

// Primitives (mode-invariant) → --ft-<ramp>-<step> (e.g. --ft-neutral-0, verified in Figma)
const primitiveRamps = [];
for (const [ramp, steps] of Object.entries(extract.primitives)) {
  if (ramp.startsWith('$')) continue;
  primitiveRamps.push(ramp);
  sdTokens[ramp] = {};
  for (const [step, hex] of Object.entries(steps)) {
    sdTokens[ramp][step] = { value: hex, type: 'color' };
  }
}

// Semantic (Dark values) → --ft-<family>-<name>. Grouped by the part before "/".
const semanticGroups = new Set();
for (const [key, entry] of Object.entries(extract.semantic)) {
  if (key.startsWith('$')) continue;
  const [group, ...rest] = key.split('/');
  const name = rest.join('-');
  semanticGroups.add(group);
  sdTokens[group] = sdTokens[group] || {};
  sdTokens[group][name] = { value: entry.dark, type: 'color' };
}

// Spacing / radius (mode-invariant, px)
for (const [k, v] of Object.entries(extract.space)) {
  if (k.startsWith('$')) continue;
  sdTokens.space[k] = { value: px(v), type: 'dimension' };
}
for (const [k, v] of Object.entries(extract.radius)) {
  if (k.startsWith('$')) continue;
  sdTokens.radius[k] = { value: px(v), type: 'dimension' };
}

// Elevation → composed box-shadow strings
for (const [k, s] of Object.entries(extract.elevation)) {
  if (k.startsWith('$')) continue;
  sdTokens.elevation[k] = {
    value: `${px(s.x)} ${px(s.y)} ${px(s.blur)} ${px(s.spread)} ${s.color}`,
    type: 'shadow',
  };
}

// Typography → family + per-style size / line-height / weight / letter-spacing
sdTokens.font.family = { base: { value: 'Roboto', type: 'fontFamily' } };
sdTokens.font.size = {};
sdTokens.font['line-height'] = {};
sdTokens.font.weight = {};
sdTokens.font['letter-spacing'] = {};
for (const [style, t] of Object.entries(extract.type)) {
  if (style.startsWith('$')) continue;
  sdTokens.font.size[style] = { value: px(t.size), type: 'dimension' };
  sdTokens.font['line-height'][style] = { value: px(t.lineHeight), type: 'dimension' };
  sdTokens.font.weight[style] = { value: String(t.weight), type: 'fontWeight' };
  sdTokens.font['letter-spacing'][style] = { value: px(t.letterSpacing), type: 'dimension' };
}

// ---------------------------------------------------------------------------
// 2. Light overrides (verified only). Map of --ft-name -> hex.
// ---------------------------------------------------------------------------

const lightByName = {};
const lightOmitted = [];
for (const [key, entry] of Object.entries(extract.semantic)) {
  if (key.startsWith('$')) continue;
  const name = varName(...key.split('/'));
  if (entry.light != null) lightByName[name] = entry.light;
  else lightOmitted.push(name);
}

// ---------------------------------------------------------------------------
// 3. Custom formats.
// ---------------------------------------------------------------------------

const GROUP_ORDER = [
  ...primitiveRamps,
  'bg',
  'text',
  'border',
  'accent',
  'status',
  'focus',
  'brand',
  'space',
  'radius',
  'elevation',
  'font',
];
const groupRank = (path) => {
  const i = GROUP_ORDER.indexOf(path[0]);
  return i === -1 ? GROUP_ORDER.length : i;
};
const sortTokens = (tokens) =>
  [...tokens].sort(
    (a, b) =>
      groupRank(a.path) - groupRank(b.path) ||
      a.name.localeCompare(b.name, 'en', { numeric: true }),
  );

const banner = (title) => `  /* ${title} */`;

StyleDictionary.registerFormat({
  name: 'ft/css-themes',
  format: ({ dictionary }) => {
    const tokens = sortTokens(dictionary.allTokens);
    const root = [];
    let lastGroup = null;
    for (const t of tokens) {
      const g = t.path[0];
      if (g !== lastGroup) {
        root.push(`${lastGroup === null ? '' : '\n'}${banner(g)}`);
        lastGroup = g;
      }
      root.push(`  --${t.name}: ${t.value};`);
    }

    const light = Object.entries(lightByName).map(([name, val]) => `  --${name}: ${val};`);
    const omitted = lightOmitted
      .map((n) => `  /* --${n}: unverified in Light — falls back to Dark (see COVERAGE.md) */`)
      .join('\n');

    return `/**
 * First Tech 2.0 design tokens — generated by build.mjs. Do not edit by hand.
 * Dark is the default theme (:root). Light applies via [data-theme="light"].
 */

:root {
${root.join('\n')}
}

[data-theme='light'] {
  /* Verified Light overrides (${light.length}). Tokens not listed inherit the Dark value above. */
${light.join('\n')}

${omitted}
}
`;
  },
});

StyleDictionary.registerFormat({
  name: 'ft/json',
  format: ({ dictionary }) => {
    const flatDark = {};
    for (const t of sortTokens(dictionary.allTokens)) flatDark[`--${t.name}`] = t.value;
    const flatLight = {
      ...flatDark,
      ...Object.fromEntries(Object.entries(lightByName).map(([n, v]) => [`--${n}`, v])),
    };
    return JSON.stringify(
      { $schema: 'ft-tokens', dark: flatDark, light: flatLight, tokens: nested(dictionary) },
      null,
      2,
    );
  },
});

StyleDictionary.registerFormat({
  name: 'ft/js',
  format: ({ dictionary }) => {
    const flatDark = {};
    for (const t of sortTokens(dictionary.allTokens)) flatDark[`--${t.name}`] = t.value;
    const flatLight = {
      ...flatDark,
      ...Object.fromEntries(Object.entries(lightByName).map(([n, v]) => [`--${n}`, v])),
    };
    return `// Generated by build.mjs. Do not edit by hand.
/** Flat CSS-variable name -> value maps, one per theme. */
export const dark = ${JSON.stringify(flatDark, null, 2)};

export const light = ${JSON.stringify(flatLight, null, 2)};

/** Nested, structured token tree (values are the Dark/canonical resolution). */
export const tokens = ${JSON.stringify(nested(dictionary), null, 2)};

export const themes = { dark, light };
export default tokens;
`;
  },
});

StyleDictionary.registerFormat({
  name: 'ft/dts',
  format: () => `// Generated by build.mjs. Do not edit by hand.
export type ThemeName = 'dark' | 'light';
export type TokenMap = Record<string, string>;
export declare const dark: TokenMap;
export declare const light: TokenMap;
export declare const themes: Record<ThemeName, TokenMap>;
export declare const tokens: Record<string, unknown>;
declare const _default: Record<string, unknown>;
export default _default;
`,
});

StyleDictionary.registerFormat({
  name: 'ft/tailwind-preset',
  format: () => {
    const cv = (name) => `var(--${name})`;
    const fromExtract = (obj, fn) =>
      Object.fromEntries(
        Object.keys(obj)
          .filter((k) => !k.startsWith('$'))
          .map(fn),
      );

    const colors = {
      transparent: 'transparent',
      current: 'currentColor',
      bg: {
        canvas: cv('ft-bg-canvas'),
        surface: cv('ft-bg-surface'),
        'surface-raised': cv('ft-bg-surface-raised'),
        inverse: cv('ft-bg-inverse'),
      },
      text: {
        primary: cv('ft-text-primary'),
        secondary: cv('ft-text-secondary'),
        tertiary: cv('ft-text-tertiary'),
        'on-accent': cv('ft-text-on-accent'),
      },
      border: {
        subtle: cv('ft-border-subtle'),
        DEFAULT: cv('ft-border-default'),
        strong: cv('ft-border-strong'),
      },
      accent: {
        DEFAULT: cv('ft-accent-default'),
        hover: cv('ft-accent-hover'),
        pressed: cv('ft-accent-pressed'),
        subtle: cv('ft-accent-subtle'),
      },
      status: {
        success: cv('ft-status-success'),
        'success-subtle': cv('ft-status-success-subtle'),
        error: cv('ft-status-error'),
        'error-subtle': cv('ft-status-error-subtle'),
        warning: cv('ft-status-warning'),
        'warning-subtle': cv('ft-status-warning-subtle'),
        info: cv('ft-status-info'),
        'info-subtle': cv('ft-status-info-subtle'),
      },
      focus: { ring: cv('ft-focus-ring') },
      brand: {
        'gradient-1': cv('ft-brand-gradient-1'),
        'gradient-2': cv('ft-brand-gradient-2'),
        'gradient-3': cv('ft-brand-gradient-3'),
        'gradient-4': cv('ft-brand-gradient-4'),
      },
    };

    const spacing = fromExtract(extract.space, (k) => [k, cv(varName('space', k))]);
    const borderRadius = fromExtract(extract.radius, (k) => [k, cv(varName('radius', k))]);
    const boxShadow = fromExtract(extract.elevation, (k) => [k, cv(varName('elevation', k))]);
    const fontSize = fromExtract(extract.type, (style) => [
      style,
      [
        cv(varName('font', 'size', style)),
        {
          lineHeight: cv(varName('font', 'line-height', style)),
          letterSpacing: cv(varName('font', 'letter-spacing', style)),
          fontWeight: cv(varName('font', 'weight', style)),
        },
      ],
    ]);

    const preset = {
      theme: {
        extend: {
          colors,
          textColor: colors.text,
          backgroundColor: colors.bg,
          borderColor: colors.border,
          ringColor: { DEFAULT: cv('ft-focus-ring') },
          spacing,
          borderRadius,
          boxShadow,
          fontFamily: { sans: ['Roboto', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
          fontSize,
        },
      },
    };

    return `// Generated by build.mjs. Do not edit by hand.
// Tailwind preset mapping --ft-* tokens via var() so utilities stay theme-aware.
/** @type {import('tailwindcss').Config} */
const preset = ${JSON.stringify(preset, null, 2)};
export default preset;
`;
  },
});

/** Build a nested { group: { name: value } } tree for programmatic consumers. */
function nested(dictionary) {
  const out = {};
  for (const t of dictionary.allTokens) {
    let node = out;
    for (let i = 0; i < t.path.length - 1; i++) {
      node[t.path[i]] = node[t.path[i]] || {};
      node = node[t.path[i]];
    }
    node[t.path[t.path.length - 1]] = t.value;
  }
  return out;
}

// ---------------------------------------------------------------------------
// 4. Run.
// ---------------------------------------------------------------------------

const sd = new StyleDictionary({
  tokens: sdTokens,
  platforms: {
    out: {
      transforms: ['name/kebab'],
      prefix: PREFIX,
      buildPath: 'dist/',
      files: [
        { destination: 'css/tokens.css', format: 'ft/css-themes' },
        { destination: 'tailwind-preset.js', format: 'ft/tailwind-preset' },
        { destination: 'index.js', format: 'ft/js' },
        { destination: 'index.d.ts', format: 'ft/dts' },
        { destination: 'tokens.json', format: 'ft/json' },
      ],
    },
  },
  log: { verbosity: 'silent' },
});

mkdirSync(join(__dirname, 'dist'), { recursive: true });
await sd.buildAllPlatforms();

// Coverage summary for the build log.
const totalSemantic = Object.keys(extract.semantic).filter((k) => !k.startsWith('$')).length;
console.log(
  `[@ft/tokens] built dist/ — Dark: ${totalSemantic}/${totalSemantic} semantic; ` +
    `Light overrides: ${Object.keys(lightByName).length}; ` +
    `Light omitted (fall back to Dark): ${lightOmitted.length} → see COVERAGE.md`,
);

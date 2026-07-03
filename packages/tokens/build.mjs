// FT 2.0 token build.
//
// Single source of truth: figma-extract.json (authoritative — Figma Plugin API, both modes + aliases).
// Engine: Style Dictionary v4. Structured to add native (iOS/Android) platforms later.
//
// Outputs (dist/):
//   css/tokens.css      :root (Dark, default) + [data-theme="light"] overrides. TWO-TIER: semantic
//                       tokens reference primitives via var(--ft-*) where they alias one.
//   tailwind-preset.js  theme.extend mapping --ft-* via var()
//   index.js / .d.ts    programmatic tokens (nested) + flat per-theme maps (resolved hex)
//   tokens.json         nested tokens + per-mode maps

import StyleDictionary from 'style-dictionary';
import { readFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const extract = JSON.parse(readFileSync(join(__dirname, 'figma-extract.json'), 'utf8'));

const PREFIX = 'ft';
const px = (n) => `${n}px`;
const varName = (...segments) => `${PREFIX}-${segments.join('-')}`;
/** "bg/canvas" -> "ft-bg-canvas", "neutral/0" -> "ft-neutral-0". */
const keyToName = (key) => `${PREFIX}-${key.replace(/\//g, '-')}`;
const aliasToVar = (aliasKey) => `var(--${keyToName(aliasKey)})`;

// ---------------------------------------------------------------------------
// 1. Flatten primitives (for alias resolution) and build the SD source tree.
// ---------------------------------------------------------------------------

/** Primitive hex by Figma key, e.g. { "neutral/0": "#ffffff", "teal/800": "#0b7065" }. */
const primByKey = {};
const primitiveRamps = [];
for (const [ramp, steps] of Object.entries(extract.primitives)) {
  if (ramp.startsWith('$')) continue;
  primitiveRamps.push(ramp);
  for (const [step, hex] of Object.entries(steps)) primByKey[`${ramp}/${step}`] = hex;
}

const semanticFamilies = new Set();
/** Per semantic token, keyed by --ft-* name: CSS value (var()-or-hex) and resolved hex, per mode. */
const semantic = {};
for (const [key, entry] of Object.entries(extract.semantic)) {
  if (key.startsWith('$')) continue;
  const name = keyToName(key);
  semanticFamilies.add(key.split('/')[0]);
  const modeCss = (m) => (m.alias ? aliasToVar(m.alias) : m.hex);
  const modeHex = (m) => (m.alias ? primByKey[m.alias] : m.hex);
  semantic[name] = {
    darkCss: modeCss(entry.dark),
    lightCss: modeCss(entry.light),
    darkHex: modeHex(entry.dark),
    lightHex: modeHex(entry.light),
  };
}

const sdTokens = { space: {}, radius: {}, elevation: {}, font: {} };

// Primitives → --ft-<ramp>-<step> (mode-invariant)
for (const [ramp, steps] of Object.entries(extract.primitives)) {
  if (ramp.startsWith('$')) continue;
  sdTokens[ramp] = {};
  for (const [step, hex] of Object.entries(steps))
    sdTokens[ramp][step] = { value: hex, type: 'color' };
}

// Semantic → --ft-<family>-<name>. SD value is the resolved DARK hex (canonical); CSS aliasing is
// layered on in the ft/css-themes format below.
for (const [key, entry] of Object.entries(extract.semantic)) {
  if (key.startsWith('$')) continue;
  const [group, ...rest] = key.split('/');
  sdTokens[group] = sdTokens[group] || {};
  sdTokens[group][rest.join('-')] = {
    value: entry.dark.alias ? primByKey[entry.dark.alias] : entry.dark.hex,
    type: 'color',
  };
}

for (const [k, v] of Object.entries(extract.space)) {
  if (k.startsWith('$')) continue;
  sdTokens.space[k] = { value: px(v), type: 'dimension' };
}
for (const [k, v] of Object.entries(extract.radius)) {
  if (k.startsWith('$')) continue;
  sdTokens.radius[k] = { value: px(v), type: 'dimension' };
}
for (const [k, s] of Object.entries(extract.elevation)) {
  if (k.startsWith('$')) continue;
  sdTokens.elevation[k] = {
    value: `${px(s.x)} ${px(s.y)} ${px(s.blur)} ${px(s.spread)} ${s.color}`,
    type: 'shadow',
  };
}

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
// 2. Ordering + custom formats.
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
const isSemantic = (t) => semanticFamilies.has(t.path[0]);

StyleDictionary.registerFormat({
  name: 'ft/css-themes',
  format: ({ dictionary }) => {
    const tokens = sortTokens(dictionary.allTokens);

    // :root — primitives literal; semantic reference primitives via var() where they alias one.
    const root = [];
    let lastGroup = null;
    for (const t of tokens) {
      const g = t.path[0];
      if (g !== lastGroup) {
        root.push(`${lastGroup === null ? '' : '\n'}  /* ${g} */`);
        lastGroup = g;
      }
      const value = isSemantic(t) ? semantic[t.name].darkCss : t.value;
      root.push(`  --${t.name}: ${value};`);
    }

    // Light — only semantic tokens whose Light value differs from Dark (others inherit).
    const light = tokens
      .filter(isSemantic)
      .filter((t) => semantic[t.name].lightCss !== semantic[t.name].darkCss)
      .map((t) => `  --${t.name}: ${semantic[t.name].lightCss};`);

    return `/**
 * First Tech 2.0 design tokens — generated by build.mjs. Do not edit by hand.
 * Dark is the default theme (:root). Light applies via [data-theme="light"].
 * Two-tier: semantic tokens reference primitives via var(--ft-*) where they alias one.
 */

:root {
${root.join('\n')}
}

[data-theme='light'] {
  /* Semantic overrides for Light (${light.length}). Tokens not listed are mode-invariant. */
${light.join('\n')}
}
`;
  },
});

/** Flat name -> resolved value map for a theme. */
const flatMap = (dictionary, theme) => {
  const out = {};
  for (const t of sortTokens(dictionary.allTokens)) {
    out[`--${t.name}`] = isSemantic(t)
      ? theme === 'light'
        ? semantic[t.name].lightHex
        : semantic[t.name].darkHex
      : t.value;
  }
  return out;
};

/** Nested { group: { name: value } } tree (Dark/canonical values). */
const nested = (dictionary) => {
  const out = {};
  for (const t of dictionary.allTokens) {
    let node = out;
    for (let i = 0; i < t.path.length - 1; i++) {
      node[t.path[i]] = node[t.path[i]] || {};
      node = node[t.path[i]];
    }
    node[t.path[t.path.length - 1]] = isSemantic(t) ? semantic[t.name].darkHex : t.value;
  }
  return out;
};

StyleDictionary.registerFormat({
  name: 'ft/json',
  format: ({ dictionary }) =>
    JSON.stringify(
      {
        $schema: 'ft-tokens',
        dark: flatMap(dictionary, 'dark'),
        light: flatMap(dictionary, 'light'),
        tokens: nested(dictionary),
      },
      null,
      2,
    ),
});

StyleDictionary.registerFormat({
  name: 'ft/js',
  format: ({ dictionary }) =>
    `// Generated by build.mjs. Do not edit by hand.
/** Flat CSS-variable name -> resolved value maps, one per theme. */
export const dark = ${JSON.stringify(flatMap(dictionary, 'dark'), null, 2)};

export const light = ${JSON.stringify(flatMap(dictionary, 'light'), null, 2)};

/** Nested, structured token tree (Dark/canonical values). */
export const tokens = ${JSON.stringify(nested(dictionary), null, 2)};

export const themes = { dark, light };
export default tokens;
`,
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

    // Flattened so utilities read cleanly: bg-accent, text-fg-on-accent, border-line, ring-focus.
    const colors = {
      transparent: 'transparent',
      current: 'currentColor',
      // backgrounds
      canvas: cv('ft-bg-canvas'),
      surface: cv('ft-bg-surface'),
      'surface-raised': cv('ft-bg-surface-raised'),
      inverse: cv('ft-bg-inverse'),
      // foreground (text)
      fg: {
        DEFAULT: cv('ft-text-primary'),
        secondary: cv('ft-text-secondary'),
        tertiary: cv('ft-text-tertiary'),
        'on-accent': cv('ft-text-on-accent'),
      },
      // borders / lines
      line: {
        DEFAULT: cv('ft-border-default'),
        subtle: cv('ft-border-subtle'),
        strong: cv('ft-border-strong'),
      },
      accent: {
        DEFAULT: cv('ft-accent-default'),
        hover: cv('ft-accent-hover'),
        pressed: cv('ft-accent-pressed'),
        subtle: cv('ft-accent-subtle'),
      },
      success: { DEFAULT: cv('ft-status-success'), subtle: cv('ft-status-success-subtle') },
      error: { DEFAULT: cv('ft-status-error'), subtle: cv('ft-status-error-subtle') },
      warning: { DEFAULT: cv('ft-status-warning'), subtle: cv('ft-status-warning-subtle') },
      info: { DEFAULT: cv('ft-status-info'), subtle: cv('ft-status-info-subtle') },
      focus: cv('ft-focus-ring'),
      brand: {
        1: cv('ft-brand-gradient-1'),
        2: cv('ft-brand-gradient-2'),
        3: cv('ft-brand-gradient-3'),
        4: cv('ft-brand-gradient-4'),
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
          ringColor: { DEFAULT: cv('ft-focus-ring'), focus: cv('ft-focus-ring') },
          ringOffsetColor: {
            canvas: cv('ft-bg-canvas'),
            surface: cv('ft-bg-surface'),
          },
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

// ---------------------------------------------------------------------------
// 3. Run.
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

const semanticCount = Object.keys(semantic).length;
const overrideCount = Object.values(semantic).filter((s) => s.lightCss !== s.darkCss).length;
console.log(
  `[@ft/tokens] built dist/ — authoritative: ${semanticCount} semantic tokens, both modes complete; ` +
    `${overrideCount} Light overrides, ${semanticCount - overrideCount} mode-invariant.`,
);

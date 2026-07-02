# @ft/tokens

First Tech 2.0 design tokens — framework-neutral, adoptable on their own. Two themes: **Dark**
(default) and **Light**, both WCAG AA.

## Install & build

```bash
pnpm --filter @ft/tokens build
```

Outputs land in `dist/`:

| File                      | Use                                                                              |
| ------------------------- | -------------------------------------------------------------------------------- |
| `dist/css/tokens.css`     | `:root` (Dark) + `[data-theme="light"]` overrides. Import once at your app root. |
| `dist/tailwind-preset.js` | Tailwind preset mapping `--ft-*` via `var()`. Add to `presets: []`.              |
| `dist/index.js`           | `dark`, `light` (flat name→value maps), `tokens` (nested), `themes`.             |
| `dist/tokens.json`        | Same data as JSON.                                                               |

## Usage

**CSS / any framework**

```css
@import '@ft/tokens/css';
/* Dark by default; add data-theme="light" on a root element to flip. */
```

```html
<html data-theme="light">
  …
</html>
```

**Tailwind**

```js
// tailwind.config.js
import ftPreset from '@ft/tokens/tailwind';
export default { presets: [ftPreset] /* … */ };
// → bg-canvas, text-primary, text-on-accent, accent, accent-hover,
//   status-error, rounded-md, shadow-2, text-body-medium, …
```

**Programmatic**

```ts
import { dark, light, tokens } from '@ft/tokens';
dark['--ft-accent-default']; // "#16b8a6"
light['--ft-accent-default']; // "#0b7065"
```

## Naming

Token names mirror Figma 1:1. Semantic families: `bg/* text/* border/* accent/* status/* focus/ring
brand/gradient-*` → `--ft-bg-*`, `--ft-text-*`, etc. Primitives: `--ft-<ramp>-<step>` (e.g.
`--ft-neutral-0`). Spacing `--ft-space-1..12`, radius `--ft-radius-*`, elevation `--ft-elevation-1..4`,
type `--ft-font-{size,line-height,weight,letter-spacing}-<style>` + `--ft-font-family-base`.

## Source of truth & coverage

Values are pulled from the [Figma file](https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v) — variable
definitions, not rendered fills. This is an **interim** build via the Figma Dev Mode MCP node-crawl;
see [`COVERAGE.md`](./COVERAGE.md) for what's verified and the 11 Light values pending the authoritative
source. `figma-extract.json` is the source-of-record; `build.mjs` transforms it via Style Dictionary.

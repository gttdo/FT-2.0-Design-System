# Decisions Log

Running record of conventions and choices, with rationale. Newest first.

## 2026-07-02 — Button (first atom, React)

- **Figma "Style" → `variant` (the one prop rename).** React reserves the `style` DOM attribute, so the
  variant prop is `variant`. Everything else mirrors Figma 1:1 (`size`, `state`, `label`, `showIcon`,
  `icon`). Code Connect maps Figma `Style` → `variant` explicitly, so the mapping stays trivial.
  Source: component set node `22:59`.
- **`state` = native + optional force** (user decision). Hover/focus/disabled come from real interaction
  (`:hover`, `:focus-visible`, native `disabled`); the `state` prop FORCES a visual via `data-state`
  for stories/controlled display. `state="disabled"` also sets the `disabled` attribute.
- **Height is not a token** — button height (44/36) = 2·padY + line-height, so we set padding + type and
  let it hug (avoids mis-mapping `h-*` onto the FT spacing scale).
- **Tailwind preset flattened** for clean utilities: `bg-accent`, `text-fg-on-accent`, `border-line`,
  `ring-focus`, `ring-offset-canvas` (no doubled `bg-bg-*`). Full palette available to every color
  utility; added `ringColor`/`ringOffsetColor`.
- **Tailwind runs in Storybook** (docs): `tailwind.config.js` (preset + content globs over `../react`),
  `postcss.config.cjs`, and a `@tailwind` layer imported in preview. The `@ft/react` package ships JS +
  types only — consumers bring their own Tailwind + the `@ft/tokens` preset.
- **Test harness:** vitest + jsdom + Testing Library + `jest-axe` (matcher augmented for vitest). This
  is the reusable a11y harness for all future React components.
- **Code Connect:** `*.figma.tsx` lives in `src` but is excluded from tsc (validated by the Figma CLI).

## 2026-07-02 — Authoritative token source (replaces interim node-crawl)

- **Source is now the Figma Plugin API** (`figma.variables.getLocalVariablesAsync`, via `use_figma`),
  read across BOTH modes with the full alias graph + `codeSyntax` web names. Closes all 11 Light gaps
  the node-crawl couldn't reach — nothing is guessed. `figma-extract.json` now stores per-mode values
  as `{ alias }` or `{ hex }`.
- **True two-tier output:** semantic CSS vars reference primitives via `var(--ft-<primitive>)` where
  they alias one; `[data-theme="light"]` re-points the 24 differing tokens. `brand/gradient-*` are
  mode-invariant (identical both modes) → omitted from the Light block. Raw semantics (subtles,
  `accent/hover|pressed` Light) emit literal hex. JS/JSON maps carry resolved hex.
- **New facts:** `teal/800 = #0b7065` primitive (no Figma web name; `accent/default` Light aliases it);
  `space/0 = 0`. **Type ramp and elevation are Figma text/effect STYLES, not variables** — sourced from
  their style definitions; re-read via Plugin API if promoted to variables later.
- Coverage is now **complete** — see `packages/tokens/COVERAGE.md` (rewritten).

## 2026-07-02 — Token build & naming conventions

- **Engine: Style Dictionary v4** (programmatic API), single source `figma-extract.json`. Custom formats
  emit the two-theme CSS, Tailwind preset, TS, and JSON. Structured to add native platforms later.
- **CSS var naming, verified vs. convention:** semantic families, `--ft-space-*`, `--ft-radius-*`, and
  `--ft-neutral-0` are byte-verified against Figma `get_variable_defs`. Other primitive ramp names
  (`--ft-teal-500`, etc.), `--ft-elevation-1..4`, and the type ramp vars
  (`--ft-font-size-<style>`, …) follow the **same confirmed `--ft-*` pattern** but Figma stores those
  as composite/effect styles without a byte-verified web name — confirm against REST `codeSyntax` when
  the authoritative source lands.
- **Light gaps → omit, don't guess.** The 11 unverified Light tokens are omitted from the
  `[data-theme="light"]` block (annotated inline) so they visibly inherit Dark rather than shipping a
  guessed color. Smoke test asserts this fallback. See `packages/tokens/COVERAGE.md`.
- **CI order:** `install → lint → build → typecheck → test` (build before typecheck/test so generated
  `dist/` exists; `dist/` is gitignored and rebuilt in CI).

## 2026-07-02 — Phase 1 scaffold

- **Package scope `@ft/*`.** Packages are named `@ft/tokens`, `@ft/react`, `@ft/web-components`,
  `@ft/brand-logos`, `@ft/docs`. The brief's starter used bare filter names (`--filter tokens`); we
  scope for publish correctness on the private registry, so the filter is `--filter @ft/tokens`.
  CLAUDE.md commands updated to match.
- **No `packages/icons`.** Lucide is consumed directly (`lucide-react` in React, `lucide-static` in
  Lit). Removed the custom icon package from the brief's §4 layout. _(user decision)_
- **`packages/brand-logos` added.** Minimal package for the ~9 payment/brand marks only, as
  tree-shakeable SVG components for React + Lit. _(user decision)_
  - Marks will be sourced from Font Awesome Brands and componentized as SVGs.
  - **Open flag:** these are trademarks with brand usage guidelines. Before production, legal/brand
    may require swapping to each network's official brand asset (Visa, Mastercard, etc. publish
    exact-spec SVGs). Not blocking for v1.
  - **Venmo:** not available in Font Awesome Free (Pro-only in 6.7.2). Shipped as an interim
    placeholder "V" glyph (`VENMO_PLACEHOLDER` in `packages/brand-logos/src/data.ts`) so the 9-mark
    API is complete. **Must** be replaced with Venmo's official asset before production.
  - **API shape:** framework-agnostic core (`renderSvg`, `logos`) at `.`; React components at
    `./react`; Lit `<ft-brand-logo>` at `./lit`. Monochrome `currentColor` marks. Built with `tsc`
    (`.js` extensions in source for Node-valid ESM output).
- **Tailwind for React only.** React uses Tailwind utilities that reference `--ft-*` via the generated
  preset. Lit web components do NOT use Tailwind (utilities don't cross the shadow DOM) — they consume
  `--ft-*` CSS variables directly and ship compiled per-component CSS. Same token contract both ways.
- **Tooling:** TypeScript 5.7, ESLint 9 flat config + typescript-eslint 8, Prettier 3, Changesets,
  GitHub Actions CI (`install → lint → typecheck → build → test`). Node ≥20, pnpm 10.
- **Changesets:** `access: restricted` (private registry); `@ft/docs` ignored (not published).

## 2026-07-02 — Token sourcing (interim)

- **Interim source = Figma Dev Mode MCP node-crawl.** `get_variable_defs` returns resolved values only
  for tokens used by the queried node, in that node's mode. We crawl Foundations pages + the Dark
  sampler (node 228:69) and Light sampler (node 228:89) + component symbols to assemble matched
  per-mode pairs, and emit a **coverage report** flagging any token we can't resolve. _(user decision)_
- **Eventual full-fidelity source:** Figma Variables REST API (Enterprise-only) or a Tokens Studio JSON
  export. Style Dictionary source will be structured so swapping the source later is low-friction.
- **Structural finding:** spacing/radius/type are mode-invariant; only color semantics flip per mode.
  Verified: `--ft-accent-default` `#16b8a6`(Dark)/`#0b7065`(Light), `--ft-text-on-accent`
  `#0a0b0d`/`#ffffff`, `--ft-status-warning` `#f5a623`/`#996205` (custom darker amber).
- **Not yet seen on-canvas** (to hunt on Foundations pages, else flag): `focus/ring`,
  `brand/gradient-*`, `status/error` + `status/*-subtle` variants, full primitive color ramp.

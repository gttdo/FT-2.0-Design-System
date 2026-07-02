# First Tech 2.0 — Design System

## What this is

Monorepo (pnpm workspaces) for the First Tech 2.0 design system: framework-neutral tokens, a React
component library, Web Components (Lit), payment/brand logos, and Storybook docs.

**Figma is the source of truth.** Pull every token value and component spec from the Figma file via
the Figma Dev Mode MCP, and cite node IDs in commits/PRs.

- Figma file: https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System
- Repo: git@github.com:gttdo/FT-2.0-Design-System.git

## Golden rules

- Never hardcode color / spacing / radius / type — use `--ft-*` tokens only.
- Mirror Figma names 1:1 (components, variant/prop names, token names).
- Export tokens from variable **definitions**, not rendered fills (some fills are baked workarounds).
- Dark is the default theme (`:root`); Light is applied via `[data-theme="light"]`.
- Never invent, approximate, or "improve" a value. If it's missing or ambiguous, **flag it** — don't guess.
- Ask before adding a dependency or deviating from token/prop names.

## Structure

- `packages/tokens` — Style Dictionary → CSS vars, TS, JSON, Tailwind preset
- `packages/react` — React components (Tailwind utilities referencing `--ft-*`)
- `packages/web-components` — Lit components (consume `--ft-*` CSS vars directly; compiled per-component CSS)
- `packages/brand-logos` — payment/brand SVG marks (React + Lit)
- `packages/docs` — Storybook (React primary; Web Component stories; Dark/Light toggle)

Package names are scoped `@ft/*`. Filter with the full name, e.g. `pnpm --filter @ft/tokens build`.

## Icons

Lucide is the UI icon set — consumed **directly**, no custom icons package.

- React: import from `lucide-react` (tree-shakeable).
- Lit / Web Components: use `lucide-static` SVGs (or `lucide` `createElement`) — Tailwind utilities do
  not cross the shadow DOM, so never rely on them inside a web component.

`packages/brand-logos` holds ONLY the ~9 payment/brand marks (Visa, Mastercard, Amex, Discover, Apple
Pay, Google Pay, App Store, Google Play, Venmo). Do not put UI icons there.

## Theming

Two themes from one set of semantic tokens. Only color semantics change per mode; spacing, radius, and
type are mode-invariant. Setting `[data-theme="light"]` on a root element flips the CSS variables and
everything re-themes. Both themes are WCAG AA — do not regress contrast.

Verified per-mode examples (Figma node 228:69 Dark / 228:89 Light):
`--ft-accent-default` `#16b8a6` → `#0b7065`; `--ft-text-on-accent` `#0a0b0d` → `#ffffff`.

## Commands

```bash
pnpm install
pnpm --filter @ft/tokens build
pnpm --filter @ft/docs storybook
pnpm lint
pnpm typecheck
pnpm test          # vitest + jest-axe
pnpm changeset     # before release
```

## Accessibility (acceptance criteria, not optional)

- Fully keyboard operable; visible focus via `--ft-focus-ring` (`:focus-visible`, 2px ring + ~2px offset).
- Correct ARIA roles/states; inputs wire `label`, `aria-describedby` (helper/error), `aria-invalid`.
- Color is never the sole indicator — pair status color with icon or text.
- `jest-axe` runs on every component; CI fails on violations.

## Definition of done (per component)

Matches Figma spec (variants/props/states/anatomy, verified via Dev Mode MCP) · React + Web Component
with identical public API · tokens only · Storybook story (all variants, controls) · unit tests +
`jest-axe` pass · keyboard/SR checked · Code Connect mapping · Changeset. Verify in **both** themes.

## Conventions & decisions

See `docs/decisions.md`.

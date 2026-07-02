# First Tech 2.0 Design System

The single source of truth for tokens, components, and patterns unifying every First Tech surface
(marketing, Account Opening, Online & Mobile Banking, PEGA) under the **Future Forward** brand.

The token layer is framework-neutral and adoptable on its own, independent of the components.

## Packages

| Package                                         | What it is                                                                                      |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| [`@ft/tokens`](packages/tokens)                 | Design tokens → CSS vars, TS, JSON, Tailwind preset. Two themes (Dark default, Light), WCAG AA. |
| [`@ft/react`](packages/react)                   | React component library (Tailwind + `--ft-*` tokens).                                           |
| [`@ft/web-components`](packages/web-components) | Lit components consuming `--ft-*` CSS variables — framework-agnostic.                           |
| [`@ft/brand-logos`](packages/brand-logos)       | Payment/brand SVG marks (React + Lit).                                                          |
| [`@ft/docs`](packages/docs)                     | Storybook documentation.                                                                        |

UI icons come from [Lucide](https://lucide.dev) directly (`lucide-react` / `lucide-static`) — there is
no custom icon package.

## Getting started

```bash
pnpm install
pnpm --filter @ft/tokens build      # build the token outputs (vendors can adopt these first)
pnpm --filter @ft/docs storybook    # run the docs
pnpm test                           # vitest + jest-axe
```

## Source of truth

The [Figma file](https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System) is
authoritative. Token values and component specs are pulled via the Figma Dev Mode MCP and cited by
node ID. See [`CLAUDE.md`](CLAUDE.md) for conventions and [`docs/decisions.md`](docs/decisions.md) for
the decision log.

# Tech Stack Picker — Agent Guide

## Project Overview

A React SPA for composing technology stacks by selecting technologies across about 50 categories in eight layers. Selections persist in `localStorage`. Users can view a summary report and copy an architecture prompt to clipboard.

**Stack:** React 19 + TypeScript 6.0 + Vite 8 + SWC + Tailwind CSS 4 + Vitest 5

## Quick Start

```bash
bunx --bun vite          # Dev server
bun run test  # Run tests
tsc -b && vite build     # Type-check + build
eslint .                 # Lint
```

## Architecture

- **Two-page SPA** — `pageView` state (`"picker"` | `"summary"`) in `App.tsx` controls view; no router library
- **Pure business logic** in `src/lib/stack.ts` — `toggleSelection`, `filterCatalog`, `getSelectedCategories`, `sanitizeSelections`; prompt builders in `src/lib/prompts.ts`
- **State management** via `useStackPicker` hook — `useState` + `useEffect` syncing to `localStorage` (key: `"tech-stack-picker:v1"`)
- **Layers** in `src/data/layers.ts` — ordered top to bottom; each has a color that always means that layer
- **Data** in `src/data/technologies.json` — each category has a `layer` and `mode: "single"` or `"multi"`. Never rename category or technology ids: saved selections depend on them

## Key Conventions

- **TypeScript strict mode** with `erasableSyntaxOnly: true` — no enums, no namespaces, no `enum` keyword
- **Tailwind CSS 4** with `@theme` custom palette (ground, surface, ink, muted, line, layer-*) — see `src/index.css`
- **Accessibility-first** — `aria-pressed`, `aria-label`, `role`, focus management, `sr-only`, `prefers-reduced-motion`
- **Icons** via `lucide-react` + simpleicons.org CDN (`https://cdn.simpleicons.org/{slug}`) with fallback to first-letter; omit `icon` when the slug does not exist there
- **No CSS modules or CSS-in-JS** — pure Tailwind utility classes
- **Testing** with Vitest + Testing Library + jsdom; unit tests in `*.test.ts`, integration tests in `*.test.tsx`

## Component Tree

```
App.tsx
├── StackSummary → Slab, CopyButton, TechnologyIcon (pageView === "summary")
└── LayerStack + SearchField + LayerSection (pageView === "picker")
    ├── LayerStack → Slab
    └── LayerSection → CategoryRow → TechnologyIcon
```

## Data Types (`src/types/catalog.ts`)

- `LayerId`: `"interface"` | `"client"` | `"server"` | `"data"` | `"ai"` | `"services"` | `"infrastructure"` | `"workflow"`
- `SelectionMode`: `"single"` | `"multi"`
- `SelectionState`: `Record<string, string[]>` — `categoryId → technologyId[]`
- `Technology`, `TechnologyCategory`, `Catalog`, `SelectedCategory`

## Important Notes

- Build uses `bunx --bun` to run Vite with Bun runtime.
- Run tests with `bun run test` (Node), not `bunx --bun vitest`: Vitest workers and jsdom 31 fail under the Bun runtime.
- TypeScript stays on 6.0 until `typescript-eslint` supports 7 as its `typescript` peer.
- React Compiler is enabled via `babel-plugin-react-compiler`.

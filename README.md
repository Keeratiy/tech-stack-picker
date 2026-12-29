<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://img.shields.io/badge/react-19-58c4dc?logo=react&logoColor=white">
    <img alt="Tech Stack Picker" src="https://img.shields.io/badge/react-19-58c4dc?logo=react&logoColor=white">
  </picture>
  <img src="https://img.shields.io/badge/typescript-6.0-3178c6?logo=typescript&logoColor=white" alt="TypeScript 6">
  <img src="https://img.shields.io/badge/vite-8-646cff?logo=vite&logoColor=white" alt="Vite 8">
  <img src="https://img.shields.io/badge/tailwind-4-06b6d4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/vitest-4-6e9f18?logo=vitest&logoColor=white" alt="Vitest 4">
  <img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License">
</p>

# 🧩 Tech Stack Picker

> Compose your ideal technology stack by browsing about 50 categories across eight layers, from interface to workflow. Select, review, and generate a shareable architecture prompt — all in one place.

## ✨ Features

- **🗂️ Browse by Layer** — Eight layers drawn as a stack that fills in as you pick
- **🎯 Flexible Selection** — Single-select (radio) and multi-select (checkbox) modes per category
- **🔍 Live Search** — Search every layer at once by name, description, or strengths
- **💾 Persistent State** — Selections automatically saved to `localStorage` across sessions
- **📋 Summary & Export** — View your complete stack and copy an architecture prompt to clipboard
- **📱 Responsive Design** — The stack becomes a scrolling layer strip on small screens
- **♿ Accessible** — Keyboard navigation, ARIA attributes, focus management, and reduced-motion support

## 🚀 Quick Start

```bash
# Prerequisites: Node.js ≥ 22, Bun ≥ 1.2

# Install dependencies
bun install

# Start development server
bunx --bun vite

# Run tests
bunx --bun vitest run --environment jsdom

# Type-check and build for production
tsc -b && vite build

# Lint
eslint .
```

## 📦 Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Framework** | [React 19](https://react.dev/) | UI component library |
| **Language** | [TypeScript 6](https://www.typescriptlang.org/) | Type-safe JavaScript |
| **Build** | [Vite 8](https://vite.dev/) + SWC | Fast dev server & bundler |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first CSS |
| **Icons** | [lucide-react](https://lucide.dev/) + [Simple Icons](https://simpleicons.org/) | UI & brand icons |
| **Testing** | [Vitest 4](https://vitest.dev/) + [Testing Library](https://testing-library.com/) | Unit & integration tests |
| **Linting** | [ESLint 10](https://eslint.org/) + [typescript-eslint](https://typescript-eslint.io/) | Code quality |
| **Compiler** | [React Compiler](https://react.dev/learn/react-compiler) | Automatic memoization via Babel plugin |

## 🏗️ Architecture

```
src/
├── main.tsx                     # Application entry point
├── App.tsx                      # Root component — manages pageView state ("picker" | "summary")
├── index.css                    # Tailwind CSS 4 theme (@theme custom palette) + base styles
│
├── types/catalog.ts             # TypeScript types (LayerId, SelectionMode, Catalog, etc.)
├── data/layers.ts               # The eight layers: order, names, colors
├── data/technologies.json       # Technology catalog, each category assigned to a layer
│
├── lib/stack.ts                 # Selection and search logic
├── lib/prompts.ts               # Image and Mermaid prompt builders
├── hooks/useStackPicker.ts      # State + localStorage sync (key: "tech-stack-picker:v1")
│
└── components/
    ├── LayerStack.tsx           # The stack: navigation and live selection
    ├── Slab.tsx                 # One isometric slab, thicker with more picks
    ├── SearchField.tsx          # Search across every layer
    ├── LayerSection.tsx         # A layer's heading and categories
    ├── CategoryRow.tsx          # Category details + technology buttons
    ├── TechnologyIcon.tsx       # Brand icon with first-letter fallback
    ├── StackSummary.tsx         # Review page
    └── CopyButton.tsx           # Copy with success and failure states
```

### Component Tree

```
App.tsx
├── StackSummary                 (pageView === "summary")
└── LayerStack + SearchField + LayerSection   (pageView === "picker")
    ├── LayerStack → Slab
    └── LayerSection → CategoryRow → TechnologyIcon
```

### Data Flow

1. `useStackPicker` hook initializes state from `localStorage` (key: `tech-stack-picker:v1`)
2. User interactions call pure functions from `lib/stack.ts` (e.g., `toggleSelection`)
3. Updated `SelectionState` flows down via props to `LayerSection` → `CategoryRow`
4. `useEffect` syncs every state change back to `localStorage`
5. `StackSummary` reads the same state to render the final report

## 🧪 Testing

```bash
# Run all tests
bunx --bun vitest run --environment jsdom

# Watch mode
bunx --bun vitest --environment jsdom
```

- **Unit tests** (`*.test.ts`) — Pure logic in `lib/stack.ts` and catalog integrity
- **Integration tests** (`*.test.tsx`) — Component rendering and user interactions via Testing Library

## 🎨 Design System

The app uses a custom Tailwind CSS 4 theme defined in `src/index.css`:

| Token | Value | Usage |
|---|---|---|
| `ground` | `#e4eae8` | Page background |
| `surface` | `#ffffff` | Buttons, inputs |
| `ink` | `#12211d` | Text, primary actions |
| `muted` | `#4b5b56` | Secondary text |
| `line` | `#c3ceca` | Dividers |
| `layer-*` | eight hues | One per layer; always means that layer |

Typography is **Archivo** from Google Fonts. Headings use the wide end of its width axis (`type-wide`).

## 📄 License

[MIT](LICENSE) © 2026 Keeratiy

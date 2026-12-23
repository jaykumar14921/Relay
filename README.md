# Relay.

> A fictional studio workspace that brings Projects, Clients, Finance, Hiring, and Sales into one shared view of who moves next.

Relay is a frontend-only demo workspace. Every work item carries a single ownership and resolution state that stays in sync across Home, the client brief, and each area view — so "waiting on us" means the same thing everywhere.

## Highlights

- **Five connected areas** — Projects, Clients, Finance, Hiring, and Sales share the same underlying work items.
- **Ownership at a glance** — every item is either *Waiting on us*, *Waiting on client*, or *Resolved*, with one-tap resolve/reopen and ownership hand-off.
- **Client call prep** — a per-client brief with the latest client message, pending items split by owner, and a live countdown to the next call.
- **Role preview** — switch between Studio lead and Editor; the Editor sees Projects and Clients only (`?role=editor`).
- **Design system page** — palette, type scale, spacing, and live component specimens.
- **Dark mode** — persisted in `localStorage` and applied before first paint (no flash).
- **Workspace search** — press `⌘/Ctrl + K` to search items and clients from anywhere.
- **Hash-based routing** — every screen has its own shareable link.
- **Responsive layout** — sticky sidebar on desktop, slide-down navigation on mobile.

## Tech stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4 (via `@tailwindcss/vite`)
- pnpm 10
- Deploys to Netlify — no backend, no environment secrets

## Getting started

Prerequisites: **Node.js 22** and **pnpm 10**.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Then open the local URL printed by Vite (default port `8443`).

## Verify

```bash
pnpm exec tsc --noEmit && pnpm build
```

## Usage

Each screen has its own link:

| Screen | URL |
| --- | --- |
| Home | `#home` |
| Projects | `#projects` |
| Clients | `#clients` |
| Finance | `#finance` |
| Hiring | `#hiring` |
| Sales | `#sales` |
| Client call prep | `#call-prep` |
| Design system | `#design-system` |

Add `?role=editor` before the `#` to open the two-area Editor view, or use the role selector in the header.

### Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `⌘/Ctrl + K` | Open workspace search |

## Project structure

```javascript
.
├── index.html            # App shell; pre-applies persisted dark theme
├── netlify.toml          # Build & publish config for Netlify
├── vite.config.ts        # Vite config (includes Figma Make dev tooling)
├── package.json
└── src/
    ├── main.tsx          # React entry
    ├── App.tsx           # Routes, layout, state, and all screens
    └── Mascot.tsx        # Home mascot illustration
```

## Deploy on Netlify

Import the GitHub repository in Netlify and deploy its default branch. The included `netlify.toml` runs `pnpm build` and publishes `dist`. The app needs no environment variables and no backend.
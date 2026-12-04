# MasterUI

## Project goal

Build reusable **components, blocks and app templates** with [shadcn/ui](https://ui.shadcn.com) (Base UI edition) and React, so they can be installed into other projects with minimal effort.

- **Components** (`src/components/ext/`): extended UI components built on shadcn + [Base UI](https://base-ui.com).
- **Blocks** (`src/blocks/`): screen sections composed from components (hero, pricing, login, stats...), inspired by [shadcn.io blocks](https://www.shadcn.io/blocks).
- **Templates** (`src/templates/`): small self-contained apps such as mailbox, kanban and code editor, running on mock data.

Every item is developed and reviewed in a live preview app, backed by mock APIs, and verified with unit and end-to-end tests. Static bundles (plain JS/CSS + HTML for Blade or legacy pages) are produced only on request.

## Stack

TypeScript (strict), React 19, Base UI, Tailwind CSS v4, Vite, Vitest, Playwright, GitHub Actions.

## How we work

The project is built through AI-assisted ("vibe coding") development with Cursor and Codex, following Spec -> Plan -> Code -> Verify -> PR.

- Step-by-step guide for humans (Vietnamese): [docs/how-to/README.md](docs/how-to/README.md)
- Agent instructions: [AGENTS.md](AGENTS.md)
- Documentation index: [docs/README.md](docs/README.md)
- Agent setup (skills, MCP, hooks): [docs/agent-setup.md](docs/agent-setup.md)

## Getting started

```bash
npm install          # install dependencies
npx skills install   # restore agent skills from skills-lock.json
npm run dev          # open the preview app at http://localhost:5173
npm run typecheck && npm run lint && npm run test
```

Project initialization is tracked in [docs/plans/phase-2-init.md](docs/plans/phase-2-init.md).

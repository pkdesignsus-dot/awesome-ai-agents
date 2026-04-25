# Mission Control — Claude Ops Dashboard

A production-quality, Liquid Glass-inspired control center for managing Claude-powered AI agents, workflows, runs, prompts, knowledge sources, integrations, analytics, and security.

Built as a fully interactive single-page React app with realistic mock data. Every button, dropdown, modal, drawer, filter, and table action is wired up — the app is designed to drop in real Claude API / tool-server / database connections later.

## Quick start

```bash
cd mission-control
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # serve the production build
```

## Tech stack

- React 19 + TypeScript
- Vite
- Tailwind CSS (custom Liquid Glass design tokens)
- Framer Motion (page, drawer, modal transitions)
- Recharts (sparkline, area, bar, pie charts)
- Lucide icons (+ inline SVG brand icons for GitHub / Linear)
- Zustand (global app state)
- clsx + tailwind-merge (`cn` helper)

## File structure

```
mission-control/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
├── tsconfig.*.json
├── public/
└── src/
    ├── main.tsx
    ├── App.tsx                 # page router + transitions
    ├── index.css               # Liquid Glass globals
    ├── lib/
    │   ├── cn.ts               # tailwind-merge helper
    │   └── format.ts           # number / date / file helpers
    ├── types/index.ts          # all shared types
    ├── mock/                   # API-shaped mock data
    │   ├── agents.ts
    │   ├── workflows.ts
    │   ├── runs.ts
    │   ├── knowledge.ts
    │   ├── prompts.ts
    │   ├── analytics.ts
    │   ├── integrations.ts
    │   ├── security.ts
    │   └── notifications.ts
    ├── store/app.ts            # Zustand global store
    ├── components/
    │   ├── shell/              # AppShell, Sidebar, TopBar, CommandPalette
    │   ├── ui/                 # GlassCard, MetricCard, StatusBadge,
    │   │                       # Button, Input, Select, Toggle, Slider,
    │   │                       # Dropdown, Modal, Drawer, DataTable,
    │   │                       # AgentIcon, BrandIcons, Toaster, ConfirmDialog
    │   └── modals/             # 18 functional modals (run, approve, new,
    │                           #   edit, assign, add source/server/integration,
    │                           #   rotate key, manage roles/permissions,
    │                           #   compare, publish, filters, alerts, …)
    └── pages/
        ├── OverviewPage.tsx
        ├── AgentsPage.tsx
        ├── WorkflowsPage.tsx
        ├── RunsPage.tsx
        ├── KnowledgePage.tsx
        ├── PromptsPage.tsx
        ├── AnalyticsPage.tsx
        ├── IntegrationsPage.tsx
        ├── SecurityPage.tsx
        └── SettingsPage.tsx
```

## Functional features

**Global shell**
- Sidebar navigation switches pages with a glowing active state (Framer Motion shared layout)
- Workspace switcher dropdown updates state + toast
- Environment selector (Production / Staging / Development) updates state + toast
- Top-bar search opens command palette; ⌘K / Ctrl+K shortcut
- Notification bell with unread badge, mark-all-read, individual dismiss
- User profile dropdown with profile / settings / sign-out
- "All systems synced" live status pill

**Command palette**
- Search-as-you-type across all commands
- Keyboard navigation (↑ ↓ Enter Esc)
- Navigates pages, opens modals, exports logs, syncs KB

**Overview**
- Animated health ring + uptime stats
- 4 KPI cards with sparklines (success, latency, tokens, spend)
- Live activity feed with filter dropdown (All / Workflow / Tool Call / Output / Error)
- Upcoming automations list
- Agent roster — click an agent to jump to inspector
- Alerts panel with dismiss
- 4 quick-action tiles (Run Workflow, Review Approval, New Agent, Export Logs)

**Agents**
- KPI cards
- Search, status / capability / owner filters, sort, grid/list toggle
- Agent cards with status badge, model, tools, current task, queue
- Right-side inspector with permissions, tools, memory bar, recent runs, quick actions
- Pause / Resume toggles status, Duplicate clones an agent, Edit opens modal, Assign Workflow opens picker
- Overflow menu with the same actions

**Workflows**
- KPI cards
- Template library with search
- Visual canvas with 6 node types, zoom in/out, hover "+" handle to add a step
- Right inspector — schedule, variables, retry policy, owner, approval gates
- Recent runs DataTable with sortable columns + status badges
- New Workflow / Save Draft / Run Now / Request Approval all wired

**Runs & Traces**
- KPI cards
- Search + agent + workflow + status filters, auto-refresh toggle (visible Live state)
- Trace timeline (proportional bars) + step chips
- Tool call details with status + duration
- Logs / Errors / Metadata tabs with log search + level filter
- Live tail badge, Export logs (downloads JSON)
- Recent runs DataTable, sortable, paginated, copy run ID, export per-run, re-run

**Knowledge**
- KPI cards
- Collections list with primary badge
- Selected collection details with Sync Now / Reindex / Export (downloads file)
- Top queries, retrieval metrics bars, animated health donut
- Connected sources grid with Add Source modal
- Recent sync events + ingestion errors with Retry buttons

**Prompt Studio**
- KPI cards
- Template list — switching loads variables, prompt, examples, version history
- Editor with system instructions, prompt template, variables (add/remove), examples (add)
- Live Preview & Test panel — model, output format, temperature slider, test input, Run Test
- Generated output, animated eval score + breakdown bars, Apply Suggestions, Copy
- Save Version pushes a new entry to version history table
- Compare Output and Publish to Agent open modals
- Rollback per version

**Analytics**
- KPI cards
- Spend over time area chart with date-range filter (7d/30d/90d) updating data
- Model mix donut (legend toggles)
- Cost by agent (sortable: cost or runs)
- Tool call frequency bar chart (sortable)
- Success by workflow + latency distribution
- Insights with action buttons that navigate to source page
- Export Report downloads a JSON report

**Integrations**
- KPI cards
- Integration grid with status pills, Manage & Reconnect buttons, overflow menus
- MCP / Server connections with status, latency, tools, last ping
- Add Integration / Add Server modals
- Recent integration events feed

**Security**
- Animated security score donut + sub-scores
- API keys list — Rotate (opens modal, generates a new fake key with copy) + Revoke
- Permissions list with Allowed/Denied chips → Manage Permissions modal
- Roles grid → Manage Roles modal
- Audit log DataTable with text search + severity filter
- Active sessions with revoke
- Configure Alerts entry → modal with toggles

**Settings**
- Workspace profile (name updates the workspace shown in the top bar)
- Billing card with usage progress
- Theme picker (Midnight / Obsidian / Aurora)
- Notification toggles (email / push / Slack)
- Default model + default temperature
- Data retention selector + PII redaction toggle
- Danger zone — Wipe Runs / Delete Workspace use the global confirm dialog

## What is mock data today

All data lives in `src/mock/*.ts` and is shaped like real API responses (IDs, ISO timestamps, costs, token counts, model names, statuses, etc.). State mutations (creating / pausing / duplicating agents, saving prompt versions, dismissing alerts, etc.) update the in-memory Zustand store.

Things that pretend to do work but are mock:
- "Run Now" / "Run Workflow" / "Sync Now" / "Reindex" simulate latency then toast success
- "Export Report" / "Export Logs" / "Export Run" download real JSON files generated client-side
- "Rotate Key" generates a fresh fake key string and surfaces it for copying
- Notification bell, alerts, queues, latencies — all seeded
- The "All systems synced" pill is decorative

## Where to add real backend connections

Replace the contents of `src/mock/*.ts` with API clients (or wrap them with a thin service layer that has the same shape):

| Domain | File | Replace with |
| --- | --- | --- |
| Agents | `src/mock/agents.ts` | `GET /v1/agents`, `POST /v1/agents`, `PATCH /v1/agents/:id` |
| Workflows | `src/mock/workflows.ts` | `GET /v1/workflows`, `POST /v1/workflows/:id/runs` |
| Runs & traces | `src/mock/runs.ts` | `GET /v1/runs`, `GET /v1/runs/:id`, log streaming via SSE/WebSocket |
| Knowledge | `src/mock/knowledge.ts` | `GET /v1/collections`, `POST /v1/collections/:id/sync` |
| Prompts | `src/mock/prompts.ts` | `GET /v1/prompts`, `POST /v1/prompts/:id/versions`, `POST /v1/prompts/:id/test` (proxied to Claude API) |
| Analytics | `src/mock/analytics.ts` | `GET /v1/analytics/*` aggregations from your warehouse |
| Integrations | `src/mock/integrations.ts` | OAuth flows + MCP server registry |
| Security | `src/mock/security.ts` | `GET /v1/audit`, `GET /v1/keys`, `POST /v1/keys/:id/rotate` |
| Notifications | `src/mock/notifications.ts` | `/v1/notifications` + WebSocket for live activity |

To call Claude directly from the Prompt Studio test runner, swap the simulated `setTimeout` block in `src/pages/PromptsPage.tsx#onTest` with an `@anthropic-ai/sdk` call (using a server-side proxy to keep your API key off the client).

The Zustand store in `src/store/app.ts` is the single integration point — every page reads selections, filters, and selections from it, so any `set*` action can be replaced with an API call that emits the same shape.

## Design notes

- "Liquid Glass" surfaces use a layered nebula background, frosted glass cards (`.glass`, `.glass-strong`, `.glass-soft`), thin gradient strokes, and soft glow accents.
- Color tokens live in `tailwind.config.js`: `midnight-{950..600}`, `glass.*`, `accent-{blue,purple,cyan,green,amber,red,pink}`.
- Status colors are centralized in `StatusBadge.tsx` so any new state can be added in one place.
- Charts use the same gradient fills + glass tooltip styling everywhere for visual consistency.
- Animations: page transitions (Framer Motion `AnimatePresence`), modal scale/fade, drawer slide-in, sidebar active-state shared layout, live pulse dots, skeleton shimmer.

## Known follow-ups

- Code-split heavy pages (Recharts and Framer Motion contribute most of the ~970 KB bundle).
- Add E2E tests with Playwright once real APIs are wired in.
- Add keyboard shortcuts for run/approve/sync (the command palette already infra-supports this).
- Replace inline brand SVGs (`BrandIcons.tsx`) with proper monochrome assets if you want exact vendor logos.

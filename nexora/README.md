# Nexora ERP Monorepo

Unified workspace for the Nexora hospital ERP ecosystem.

## Structure

```
nexora/
├── apps/           # Frontend interface layer (5 standalone apps)
├── packages/       # Shared business logic & UI
└── backend/        # Supabase migrations & RLS
```

## Apps

| App | Port | Purpose |
|-----|------|---------|
| `@nexora/hospital` | 3000 | Central ERP — all 19 operational modules |
| `@nexora/doctor` | 3001 | Clinical EMR & schedules |
| `@nexora/patient` | 3002 | Consumer portal — bookings, reports |
| `@nexora/vendor` | 3003 | B2B SCM — RFQs, deliveries |
| `@nexora/manager` | 3004 | Executive BI & approvals |

## Quick start

```bash
cd nexora
npm install
npm run dev:doctor      # port 3001 — workspace import demo
npm run dev:hospital    # port 3000 — full ERP
npm run build           # packages build (^build) then apps
npm run typecheck       # topo-ordered typecheck across workspace
```

## Phase 2 · Turborepo pipeline

| Task | Behavior |
|------|----------|
| `topo` | Topological ordering — `^topo` ensures dependencies resolve first |
| `build` | `^build` — packages emit `dist/` before apps run `next build` |
| `dev` | `^topo` then persistent, **uncached** dev servers |
| `typecheck` | `^topo` — parallel TS validation with cache |
| `lint` | `^topo` — lint after graph is ordered |

Exports use **source maps** (`src/`) for zero-build local dev; `build` emits `dist/` for CI cache artifacts. Apps set `transpilePackages` in `next.config.ts`.

## Packages

- `@nexora/types` — Database schemas & cross-app TypeScript models
- `@nexora/shared` — Constants, helpers, billing calculators
- `@nexora/auth` — Supabase auth wrappers & RBAC middleware
- `@nexora/api` — Headless services & automation pipeline
- `@nexora/ui` — Tailwind UI primitives
- `@nexora/components` — Compound layout blocks

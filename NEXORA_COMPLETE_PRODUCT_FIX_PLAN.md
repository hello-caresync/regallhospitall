# Nexora — Complete Product Fix Plan (Backend + Frontend + Real-Time + Security + QA)

**Goal:** Take this repo from "demo-data prototype with UI built out" to a genuinely working, real-time, production-safe application.

**How to use this with Cursor:** Work top to bottom. Each phase has a **why**, a **task list with exact file paths**, and a **done-when** check. Don't let Cursor run the whole file in one shot — feed it one numbered task at a time and review the diff, especially in Phase 2 (auth) and Phase 4 (schema), because later phases depend on decisions made there. This file supersedes the earlier backend-only plan; everything from that one is folded in below under Phases 0–3.

---

## How the repo is structured today (context for Cursor)

- **Frontend + most "backend"**: Next.js App Router (`app/`), calling Supabase directly from client components (`lib/supabase/client.ts`) and from a handful of API routes (`app/api/*`, only 7 exist today).
- **Database**: Supabase/Postgres, schema spread across 40+ files in `supabase/`, with real duplication (see Phase 4).
- **A second, unused backend**: `nexora-backend/` — standalone Express + Prisma service, not called from the frontend anywhere found.
- **A third, separate app**: `nexora-erp/` — its own Next.js app nested in the repo.
- **Dead scaffold**: `src/app/` — leftover starter template, ignored by Next.js at runtime but confusing to read.
- **Auth today**: every portal (doctor, patient, and likely staff/vendor/hospital) has a `dev-auth.ts` file with hardcoded demo accounts, and login flows silently fall back to those accounts when the real API call fails — because in several cases the real API route doesn't exist yet.
- **Data today**: 98 files reference `lib/mock-data.ts` or similar mock/fallback data. A `NEXT_PUBLIC_USE_DEMO_SEED` flag exists to gate this (`lib/shared/demo-mode.ts`) but it isn't consistently checked everywhere mock data is used.
- **TypeScript**: compiles clean today (`npx tsc --noEmit` → 0 errors). Keep it that way — treat any new type error introduced by these fixes as a blocker, not a warning to suppress.

---

## Phase 0 — Environment setup

*(Same as before — do this first, nothing else is testable without it.)*

1. Create `.env.example` at the repo root:
   ```bash
   # --- Supabase (primary backend) ---
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key   # server-only, never NEXT_PUBLIC_

   # --- Auth ---
   JWT_SECRET=generate-a-long-random-string

   # --- Admin portal ---
   ADMIN_DEV_EMAIL=admin@yourdomain.com
   ADMIN_DEV_PASSWORD=set-a-real-password
   DEFAULT_DOCTOR_ID=

   # --- Super Admin Vault (server-only) ---
   SUPER_VAULT_MASTER_KEY=set-a-long-random-secret
   SUPER_VAULT_SECRET_GATE=

   # --- Feature flags ---
   NEXT_PUBLIC_USE_DEMO_SEED=false

   # --- nexora-backend/ (only if kept as a separate service — see Phase 3) ---
   DATABASE_URL=postgresql://...
   DIRECT_URL=postgresql://...
   ```
2. Copy to `.env.local` with real values; confirm `.env.local` stays gitignored (it already is).
3. In `lib/shared/client/supabase.ts`, drop the unprefixed `process.env.SUPABASE_URL` / `SUPABASE_ANON_KEY` fallback — standardize on `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` everywhere.

**Done when:** every env var referenced anywhere in `app/`, `lib/`, `components/` is listed in `.env.example`, and the app has one canonical name per credential.

---

## Phase 1 — Critical security fixes (before any deploy, even staging)

### 1.1 Admin password check exposed to the client
`lib/admin/auth.ts` reads `NEXT_PUBLIC_NEXORA_ADMIN_PASSWORD` — any `NEXT_PUBLIC_*` var ships in the browser bundle. Move the check into a server route/action; rename to `NEXORA_ADMIN_PASSWORD` (no prefix). Delete `NEXT_PUBLIC_NEXORA_ADMIN_DEV_PASSWORD`.

### 1.2 Super Admin Vault passcodes hardcoded + client-exposed
`lib/super-vault/constants.ts` hardcodes `ACCEPTED_MASTER_KEYS = ['admin123', 'NEXORA@SUPER2026', 'curasync2026', 'superadmin']` in source, checked client-side, plus an override via `NEXT_PUBLIC_SUPER_VAULT_MASTER_KEY`. Fix:
1. Delete `ACCEPTED_MASTER_KEYS`.
2. Add `app/api/super-vault/unlock/route.ts` — hash-compares the submitted passcode against a server-only `SUPER_VAULT_MASTER_KEY` (or a hashed row in a Supabase table with RLS), and returns an `httpOnly` session cookie on success.
3. Update the vault UI to call this route instead of the client-side check.
4. **Rotate all four leaked passcodes** — treat them as compromised since they were committed to source control.

**Done when:** `grep -r "admin123\|NEXORA@SUPER2026\|curasync2026" app lib components` returns nothing, and no password/passcode comparison happens in client-bundled code anywhere in the app.

---

## Phase 2 — Fix auth for every portal (not just doctor)

**Problem, generalized:** The doctor portal, and very likely the patient portal (`lib/patient/auth/dev-auth.ts` mirrors the same shape, backed by `lib/ecosystem/seed.ts` demo credentials), authenticate against hardcoded accounts and/or silently fall back to them when a real API call fails. Before shipping, every portal needs a real, verified auth path with no silent fallback.

### 2.1 Doctor portal
1. Add `app/api/doctor/auth/login/route.ts`:
   ```ts
   import { NextResponse } from 'next/server';
   import { createServerSupabase } from '@/lib/supabase/server';

   export async function POST(req: Request) {
     const { email, password } = await req.json();
     if (!email || !password) {
       return NextResponse.json({ success: false, error: 'Email and password required' }, { status: 400 });
     }

     const supabase = createServerSupabase();
     const { data, error } = await supabase.auth.signInWithPassword({ email, password });
     if (error || !data.user) {
       return NextResponse.json({ success: false, error: 'Invalid email or password.' }, { status: 401 });
     }

     const { data: doctor, error: doctorError } = await supabase
       .from('doctors')
       .select('id, user_id, hospital_id, full_name, specialization, role, license_number')
       .eq('user_id', data.user.id)
       .single();

     if (doctorError || !doctor) {
       return NextResponse.json({ success: false, error: 'No doctor profile found for this account.' }, { status: 403 });
     }

     return NextResponse.json({
       success: true,
       accessToken: data.session?.access_token,
       user: {
         doctorId: doctor.id,
         userId: doctor.user_id,
         hospitalId: doctor.hospital_id,
         email: data.user.email,
         fullName: doctor.full_name,
         specialization: doctor.specialization,
         role: doctor.role,
         licenseNumber: doctor.license_number,
       },
     });
   }
   ```
2. In `lib/doctor/auth/dev-auth.ts`: remove the `catch` block inside `apiLogin()` that falls back to `devLogin()`. A failed fetch should return a real error to the UI.
3. Wrap `DEV_DOCTOR_ACCOUNTS` and `devLogin()` in `if (process.env.NODE_ENV !== 'production')`, or delete once Supabase-backed accounts exist for all 4 demo doctors.

### 2.2 Patient portal
Apply the identical fix to `lib/patient/auth/dev-auth.ts` and whatever calls `patientLogin()`:
1. Add `app/api/patient/auth/login/route.ts` following the same `signInWithPassword` + profile-lookup pattern against a `patients` table.
2. Remove any silent fallback to `SEED_PATIENT` / `DEMO_PATIENT_*` from `lib/ecosystem/seed.ts` in the live login path — those constants should only feed local dev seeding scripts, never production auth.
3. Gate demo credentials behind `NODE_ENV !== 'production'` the same way.

### 2.3 Staff / vendor / hospital portals
Audit `lib/auth/staff-credential-auth.ts`, `lib/auth/vendor-auth.ts`, `lib/auth/hospital-admin-auth.ts`, and `lib/auth/hospital/member-auth.ts` for the same "hardcoded accounts + silent fallback on fetch failure" shape. For each one found:
1. Confirm a real API route exists and is actually called (not just present but unreferenced).
2. Confirm failures surface a real error instead of degrading to demo data.
3. Confirm passwords are checked via Supabase Auth or `bcryptjs` server-side (`lib/auth/password.ts`, `lib/auth/hospital/password-utils.ts` already use bcrypt correctly — just verify they're called from server code, not client components).

### 2.4 Demo mode should be the *only* way demo data appears
`lib/shared/demo-mode.ts`'s `isDemoMode()` is a reasonable, explicit toggle (`NEXT_PUBLIC_USE_DEMO_SEED`). Audit call sites of `lib/mock-data.ts` and other `MOCK_*` constants (98 files reference these) and make sure every one of them either:
- Is only used behind `if (isDemoMode())`, or
- Is deleted and replaced with a real Supabase query.

Any mock data rendered when `NEXT_PUBLIC_USE_DEMO_SEED=false` in production is a bug — track every offending file as you find it.

**Done when:** logging in with a wrong password on any portal shows a real "invalid credentials" error, not a redirect into a hardcoded demo account; and `NEXT_PUBLIC_USE_DEMO_SEED=false` in `.env.local` results in zero mock/demo data visible anywhere in the app (empty states instead).

---

## Phase 3 — Pick one backend architecture

1. Confirm `nexora-backend/` (Express + Prisma) is unused: `grep -r "nexora-backend" app lib components`. If nothing calls it, move it to its own repo or clearly document it as a separate, independently-deployed service — don't leave it half-wired inside this project.
2. Same check for `nexora-erp/`. Either merge its routes into `app/` or split it out as its own deployable app with its own README.
3. Delete `src/app/` (leftover "CareSync" starter scaffold — Next.js already ignores it since root `app/` exists, but it's dead weight).
4. Make every `app/api/*` route (the 7 existing ones, plus the new auth routes from Phase 2) consistently use `createServerSupabase()` from `lib/supabase/server.ts` — audit for any route instantiating its own ad hoc client.

**Done when:** there is exactly one backend data path (Supabase, called from Next.js server/client code), and any other backend code in the repo is either removed or clearly labeled as a separate, non-integrated service.

---

## Phase 4 — Database schema consolidation

`/supabase` has 40+ files with duplicate `CREATE TABLE` statements for the same tables: `appointments`, `medical_records` (×3), `emergency_alerts` (×3), `system_notifications` (×3), `hospital_staff`, `billing_invoices`, `opd_queue`, `invoices`, `purchase_orders`, `shipments`, `channel_messages`, `clinical_notes`, `system_events`.

1. For each duplicated table, diff every file defining it; pick the canonical, most complete version.
2. Rebuild as `supabase/migrations/0001_*.sql`, `0002_*.sql`, etc. using Supabase CLI numbering, one definition per table.
3. Move superseded files to `supabase/_archive/` with a `supabase/README.md` note: "Canonical schema is in `migrations/`; `_archive/` is historical, do not run."
4. Fix the realtime table-name typo in `lib/hospital/operations/realtime.ts`: it subscribes to both `emergency_triage` (real, matches `supabase/emergency-triage-bridge.sql`) and `emergency_triages` (typo, doesn't exist — dead subscription). Remove the plural one.
5. Apply the consolidated migrations to a **fresh** Supabase project to confirm a clean run with no conflicts.
6. Re-apply/fold in `supabase/doctor-rls.sql` and any other RLS files after the schema is final, since policies reference exact table/column names.

**Done when:** the migrations apply top-to-bottom on a fresh project with zero errors, and each table exists in exactly one file.

---

## Phase 5 — Middleware & session hardening

1. Delete `middleware.disabled.ts` and `middleware.server.ts`; keep only `middleware.ts`.
2. Current `middleware.ts` only checks whether cookies like `nexora_role` *exist* — it never verifies the value. Update it to call `supabase.auth.getUser()` (via `createServerClient` from `@supabase/ssr`, similar to the pattern already written in the now-deleted `middleware.disabled.ts`) so a forged cookie can't bypass route protection.
3. Migrate portals off raw `localStorage`/`sessionStorage` session objects (56 files currently do this) toward Supabase's cookie-based session (`@supabase/ssr`'s `createBrowserClient`/`createServerClient`, already scaffolded in `lib/supabase/client.ts` / `lib/supabase/server.ts`). Keep `localStorage` only for non-sensitive UI state (theme, last-viewed tab).

**Done when:** a session cookie with a made-up value is rejected by middleware, and inspecting Application → Local Storage in devtools shows no raw auth tokens for a logged-in user.

---

## Phase 6 — Make it actually real-time everywhere

The app already has real-time wiring in many places (`lib/doctor/appointments-realtime.ts`, `lib/doctor/command-center/hooks.ts`, `lib/hospital/operations/*-sync.ts`, `lib/nexora-doctor/useDoctorRealtime.ts`, etc.) using Supabase `postgres_changes` channels. To make this reliable end-to-end:

1. **Table names must match Phase 4's consolidated schema exactly.** Re-check every `.channel(...).on('postgres_changes', { table: '...' })` call against the final table names — the `emergency_triage`/`emergency_triages` mismatch found in Phase 4 is very likely not the only one; do a full pass once schema is finalized.
2. **RLS must allow the subscribing user to actually receive rows.** Supabase Realtime respects RLS — a channel can be "connected" and still receive nothing if the policy doesn't grant `SELECT` to that user/role. Test each realtime feature logged in as the actual role it's built for, not just as a service-role/admin user.
3. **Unsubscribe on unmount.** Audit each `useEffect` that opens a `.channel(...)` — confirm it returns a cleanup function calling `supabase.removeChannel(channel)` (or `channel.unsubscribe()`). Missing cleanup leaks open WebSocket subscriptions as users navigate between pages, which will degrade performance over a session.
4. **Avoid duplicate channel names.** Several hooks generate channel names like `` `doctor-${doctorId}-dashboard-metrics` `` — good practice. Double check any channel with a static name (e.g. `'realtime-emergency'`, `'curasync_appointments_realtime'`) isn't opened more than once simultaneously by multiple mounted components, which can cause duplicate event handling.
5. **Connection-state UX:** add a visible indicator (even a small dot/badge) for realtime connection status per dashboard, so users can tell "live" from "stale" — right now if a channel silently fails to connect, the UI has no way of showing that data isn't updating.

**Done when:** for each major realtime feature (appointments, queue, emergency triage, messaging, billing/procurement sync), a change made in one browser tab/session appears in another logged-in session within a couple of seconds, with no manual refresh — verified against the real (non-demo) database.

---

## Phase 7 — Error handling & resilience

1. **API routes:** every route under `app/api/` should validate its input (use `zod`, which is already a dependency) and return structured `{ success: false, error }` responses on failure — never let an unhandled exception 500 with a stack trace exposed to the client.
2. **Client data fetching:** wrap Supabase queries in consistent loading/error/empty states. Since `@tanstack/react-query` is already a dependency, standardize on it for all data fetching (queries + mutations) instead of ad hoc `useEffect` + `useState` fetch patterns, which is easy to get wrong around race conditions and stale closures.
3. **Global error boundary:** confirm `app/layout.tsx` (or a nested layout) has a React error boundary (`error.tsx` files per route segment are the Next.js App Router convention) so one broken widget doesn't take down an entire dashboard.
4. **Form validation:** audit forms across `components/doctor`, `components/patient`, `components/hospital` etc. for consistent client-side validation before hitting Supabase — currently variable across modules.

**Done when:** killing network access mid-session (DevTools → Network → Offline) produces a visible, graceful error state on every page tested, not a blank screen or console-only failure.

---

## Phase 8 — Testing

1. `vitest.config.ts` and `tests/auth.test.ts` exist but `package.json` has no `"test"` script — add:
   ```json
   "scripts": {
     "test": "vitest run"
   }
   ```
2. Add integration tests for the new auth routes from Phase 2 (valid login, invalid password, missing profile row).
3. Add at least one realtime smoke test per portal: seed a row via the service-role client, assert the subscribed hook/component receives the event within a timeout.
4. Add RLS tests: attempt to read/write data as each role (doctor, patient, staff, vendor, admin) against tables that shouldn't be accessible to that role, and assert Supabase rejects it.

**Done when:** `npm test` runs and passes, covering auth, at least one realtime path, and RLS boundaries.

---

## Phase 9 — Build & deployment readiness

1. `next/font/google` (Inter, in `app/layout.tsx`) fetches `fonts.googleapis.com` at build time — this will break builds in any network-restricted CI/Docker environment. Confirm your actual build host has access, or self-host the font file locally instead.
2. Add `"test": "vitest run"` (Phase 8) and consider adding a `"typecheck": "tsc --noEmit"` script so CI can gate on both.
3. Set up a CI pipeline (GitHub Actions is the natural fit given `.github`-style tooling already present via `@cloudflare/next-on-pages`) that runs: install → typecheck → lint → test → build, on every PR.
4. Confirm the `Dockerfile` and `docker-compose.yml` reference the same env var names finalized in Phase 0 — env var drift between local dev and Docker is a common source of "works on my machine" bugs.
5. Decide on and document the actual deployment target (Vercel vs Cloudflare Pages vs Docker — the repo currently has config for more than one: `@cloudflare/next-on-pages`, `Dockerfile`, and standard Next.js). Pick one as primary to avoid config drift between unused deployment paths.

**Done when:** a clean checkout + `npm install` + documented env vars + one documented deploy command reproducibly builds and deploys the app.

---

## Master checklist — "is it actually bug-free and real-time yet?"

Run through this after all phases:

- [ ] `npx tsc --noEmit` → 0 errors
- [ ] `npm test` → all passing
- [ ] `npm run build` succeeds in your real deployment environment
- [ ] No hardcoded passwords/passcodes anywhere in `app/`, `lib/`, `components/` (`grep -ri "admin123\|doctor123\|curasync2026"` returns nothing)
- [ ] Every portal's login rejects wrong credentials with a real error, no fallback to demo accounts in production
- [ ] `NEXT_PUBLIC_USE_DEMO_SEED=false` shows zero mock data anywhere — real empty states instead
- [ ] `supabase/migrations/*.sql` applies cleanly to a fresh project, one definition per table
- [ ] Every `postgres_changes` subscription's table name exists in the final schema
- [ ] Every realtime `useEffect` cleans up its channel on unmount
- [ ] A change in one logged-in session appears live in another session for: appointments, queue, emergency triage, messaging, billing/procurement
- [ ] Middleware rejects forged/invalid session cookies, not just missing ones
- [ ] No `NEXT_PUBLIC_*` env var holds a secret (password, passcode, service-role key)
- [ ] Offline/network-failure states are handled gracefully on every major page, not blank/broken
- [ ] `nexora-backend/` and `nexora-erp/` are either removed, archived, or clearly documented as separate, non-integrated services
- [ ] `src/app/` leftover scaffold is deleted

---

## Suggested order to hand this to Cursor

1. Phase 0 — env setup (15 min)
2. Phase 1 — security-critical fixes (urgent, small surface area)
3. Phase 2 — auth for every portal (this is the one that unblocks real backend testing)
4. Phase 4 — schema consolidation (slowest phase, review carefully)
5. Phase 3 — pick one backend (mostly deletion/archiving, low risk)
6. Phase 5 — middleware/session hardening
7. Phase 6 — realtime correctness pass across all modules
8. Phase 7 — error handling & resilience
9. Phase 8 — testing
10. Phase 9 — build & deployment readiness
11. Run the master checklist above before calling it production-ready

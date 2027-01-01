# Tasks (one per session, in order)

Work directly on `main`; commit and push each verified task, then report its checks and status for owner review.

- [x] **T0 Clean base** (s2, s3). npm only: delete `pnpm-lock.yaml`, `.eslintrc.js` and the `pnpm` block; match `eslint-config-next` to Next; lint script `eslint .`; add vitest. Fix README.
  Done: `npm ci`, build, lint and test all run.
- [x] **T1 Database** (s3, s4). `db.ts`, migration, `migrate.mjs`.
  Done: migration applies to an empty database; all 7 tables have row level security.
  Verified independently by Claude in a separate PostgreSQL 16.2 environment, as confirmed by the project owner: 4/4 tests passed, migration ran twice correctly, and all 8 tables (7 application tables + migration tracker) have RLS.
- [ ] **T2 Identity** (s5). `crypto.ts`, `session.ts`, `accounts.ts`, `make-codes.mjs`, `/join`, `/login`, `/recover`, logout.
  Done: a used code fails; a taken alias keeps the code; lockout works; tests pass.
- [ ] **T3 Remove old auth** (s8). Delete test users, `AuthContext`, `ProtectedRoute`, `/signup`, `/logout`, `/dms`, `/profile`, `HOME-PREVIEW.md` and unused components.
  Done: build passes with no dead imports.
- [ ] **T4 Real feed** (s6, s8). `posts.ts`, actions, protect `/home`, then remove the dev-only `notFound()` and demo data.
  Done: two browsers see each other's posts after refresh; signed out sees nothing, in a production build.
- [ ] **T5 Moderation** (s7). Report, auto-hide, `/mod`, `make-mod.mjs`, `/rules`.
  Done: third report hides; restore and remove work; a member can't reach `/mod` or call its actions.
- [ ] **T6 Design polish**. Avatar colour from alias, composer layout, report menu, loading/empty/error states.
  Done: screenshots at 375px and 1440px; keyboard only works.
- [ ] **T7 Hardening** (s1, s9). Headers, `/privacy`, check nothing sensitive is logged.
  Done: headers visible with `curl -I`; full flow passes on a production build.

## Before any real user
- [ ] Written approval from HR / management
- [ ] Legal check: IT Rules, DPDP, grievance contact, retention
- [ ] Second moderator
- [ ] Host logs checked and privacy page matches them

# WhisperFeed status

## Now

T1 Database — implementation on `task/t1-database`; real PostgreSQL verification pending. Do not merge or start T2 until the real database test passes.

## Progress

- T0 Clean base: marked complete in the pilot baseline.
- T1 Database: server-only lazy pool, seven-table migration, transactional migration tracking with RLS, environment example, scripts and tests implemented. Checklist remains unchecked.
- T2–T7: not started.

## Session log

- 2027-01-01 — T1 scoped implementation. The schema SQL matches architecture section 4 exactly. Build and lint passed (four existing lint warnings); Vitest passed three tests and skipped the disposable-database integration test. A real PostgreSQL 17.12 instance initialized, but startup failed with `could not create Unix socket ... Operation not permitted` and `FATAL: could not create any Unix-domain sockets`. Migration run twice and runtime RLS verification are **not verified**. No changes to production, pilot, main, or other tasks.
- Next: run `npm run migrate` twice and `WF_TEST_DATABASE_URL=<separate empty disposable database> npm test` against disposable PostgreSQL databases; verify all seven application tables and the tracking table have RLS enabled. Never point the tests at a real environment.

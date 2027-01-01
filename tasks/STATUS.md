# WhisperFeed status

## Now

Single-branch workflow — the owner approved direct work on `main`, no new branches or pull requests. The verified T1 and CI commits are included in this transition. CI checks pushes to main. Transition run [53157768778](https://github.com/Sam06002/WF/actions/runs/53157768778) passed all steps and 4/4 tests. Only main remains; no open pull requests. T2 has not started.

## Progress

- T0 Clean base: marked complete in the pilot baseline.
- T1 Database: server-only lazy pool, seven-table migration, transactional migration tracking with RLS, environment example, scripts and tests implemented. Independently verified on PostgreSQL 16.2; checklist complete.
- CI: Node 22, PostgreSQL 17 service, read-only contents permission; both original runs green (4/4 tests, no skips).
- T2–T7: not started.

## Session log

- 2027-01-01 — T1 scoped implementation. The schema SQL matches architecture section 4 exactly. Build and lint passed (four existing lint warnings); Vitest passed three tests and skipped the disposable-database integration test. A real PostgreSQL 17.12 instance initialized, but startup failed with `could not create Unix socket ... Operation not permitted` and `FATAL: could not create any Unix-domain sockets`. Migration run twice and runtime RLS verification were not verified in that environment. No changes to production, pilot, main, or other tasks.
- 2027-01-01 — Claude independently verified T1 in a separate environment on PostgreSQL 16.2, as confirmed by the project owner: 4/4 tests passed, the migration ran twice correctly, and all eight tables have RLS enabled. T1 is complete; PR #1 is ready for review. This result was produced by Claude, not by the project owner or a rerun by the assistant.
- 2027-01-01 — The owner merged PR #1 and approved a separate CI check with Node 22 to match local development, contents: read permissions, and a disposable PostgreSQL 17 service. Actions run [53141920153](https://github.com/Sam06002/WF/actions/runs/53141920153) passed on Node 22.24.0 and PostgreSQL 17.12: clean install, production build, lint (0 errors, four existing warnings), and 4/4 tests. Verbose logs explicitly confirm `applies once to an empty disposable database and enables RLS` passed, not skipped.
- 2027-01-01 — Final CI PR run [53142242619](https://github.com/Sam06002/WF/actions/runs/53142242619) passed all steps and 4/4 tests. The owner subsequently requested one main branch and direct pushes instead of new pull requests. All previous branch heads are ancestors of the verified CI commit. Preserve that history; switch the trigger to pushes to main without changing test coverage or runtime.
- 2027-01-01 — Fast-forwarded main to `795fa467`, retaining all previous commits. Main push CI passed on Node 22.24.0 and PostgreSQL 17.12: install, build, lint (0 errors, four existing warnings), 4/4 tests including the migration/RLS integration test (126 ms, not skipped). Removed the three redundant remote branches after confirming they had zero commits ahead of main; the superseded CI PR #2 closed because its commits are already on main. No history rewrite or application code change.
- Next: only start T2 when requested. The `server-only` dependency is approved. Run an independent security review of the T2 changes before pushing, even if tests pass.

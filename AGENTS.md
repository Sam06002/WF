<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# WhisperFeed

Pseudonymous feed for one office. Design: `docs/ARCHITECTURE.md`. Tasks: `tasks/todo.md`.

## Each session
1. Read `tasks/lessons.md`, then only the task you were given and the architecture sections it names.
2. Work directly on `main` after the owner requests a task. Briefly explain the plan; ask for approval when a new dependency, architecture change, or consequential decision requires it.
3. Do that one task. Don't start the next.
4. Prove it works (commands and output), then tick the task only when verification is complete. Commit and push directly to `main`; no new branches or pull requests.
5. Report the commit hash, changes, test results and GitHub Actions status for owner review. Run an independent security review for T2 before pushing its implementation.
6. After any correction from me, add a rule to `tasks/lessons.md`.

## Rules
- Never force-push, rewrite history, overwrite uncommitted work, or bypass failing checks.
- Simplest change that works. Small diffs, no hacks, no unrelated refactors.
- Use npm. Ask before adding a dependency not named in the architecture.
- Never store or log emails, real names, IP addresses, passwords or codes.
- No analytics or third-party scripts, fonts or images.
- Database access only in server code under `lib/server/`.
- Every server action and protected page calls `requireAccount()` or `requireMod()` itself.
- Don't change the architecture silently. If it looks wrong, stop and say why.
- Out of scope: channels, DMs, profiles, following, search, uploads, notifications, dashboards.

## Checks
`npm run build`, `npm test`, `npm run lint` (tests and lint are set up in T0).
- After each task, update tasks/STATUS.md: Now, Progress and Session log.

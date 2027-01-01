# Prompts

## Codex: every task (new session each time)
> Do task T_ from tasks/todo.md. Follow AGENTS.md. Read only the architecture sections that task lists and the files you need to change. Show me your plan first.

Extra line to add for some tasks:
- T1: "I'll put DATABASE_URL in .env.local myself. Use a local or test database, never production."
- T2: "Write tests first for code hashing, password verify, single-use codes and lockout."
- T4: "Keep the existing feed components and their look."
- T6: "Change presentation only, no server code."

## ChatGPT: review after T1, T2, T4, T5 (paste the diff)
> Review this diff as a hostile security reviewer. The app must not link an account to a real person. Look for missing auth checks, data leaks to the browser, race conditions and sensitive logging. List only real problems, worst first, each with a fix.

## ChatGPT: copy
> Write short plain-English rules and a privacy note for a pseudonymous office feed. Don't promise full anonymity. Use only these facts: [paste architecture sections 1, 5 and 7].

## Back to Claude: architecture only
> WhisperFeed. Problem: [one line]. Relevant architecture section: [paste]. Error or diff: [paste]. What Codex suggests: [one line]. Decide and tell me what to change in the docs.

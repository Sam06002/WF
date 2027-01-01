# Lessons
Add one line per correction: what went wrong -> the rule that prevents it.
- Codex changed build config to get round its sandbox -> never do that; report the blocked command instead.
- CI runtime differed from the local runtime -> use Node 22 until both are upgraded together.
- Independent verification was misattributed -> clearly record who ran a check and in which environment; distinguish that from our own run.

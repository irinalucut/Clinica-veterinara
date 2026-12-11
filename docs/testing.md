# Testing

How to check that something works. Read this before saying that it does.

## The quick check

```
bin/check          macOS, Linux, Git Bash
bin\check.cmd      Windows (cmd or PowerShell)
```

Out of the box, bin/check verifies the agent configuration: AGENTS.md has no
placeholder left and stays short, every document in docs/ has its line in AGENTS.md
and every line points to a file that exists, CLAUDE.md and
.github/copilot-instructions.md point to AGENTS.md instead of copying it.

When the project has code, add its own checks (lint, tests) at the marked
place at the end of bin/check, so one command still answers "is it green?".

## Rules

- "Done" is said only after bin/check is green and the behaviour was tried by hand.
- A failing test is reported, not removed or rewritten to pass.

## Project tests

There are no automated tests yet, and no test tool is installed.
Until there are, check a change like this:

1. Run bin/check.
2. Build it: `docker compose exec app yarn build` must finish without errors.
3. Open http://localhost:5173 (see docs/dev-environment.md) and try the change by hand.

Adding a test tool (for example Vitest) is a new dependency: ask first
(docs/hard-rules.md, rule 3).

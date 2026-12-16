# AI-assisted development workflow

Use Claude, GPT, and Gemini as collaborators on the same game task. The
repository and its Git history are the shared source of truth; do not let
multiple models edit the same working tree at the same time.

## Project context

- Cloudling Arcana is a browser RPG. `index.html` is the playable, built game.
- Edit the corresponding files in `src/` first, then rebuild `index.html`.
- `src/rebuild.sh` currently contains machine-specific paths. Review and adapt
  those paths for your environment before using it.
- Keep changes focused, preserve the game's existing style, and test the actual
  gameplay behavior affected by a change.

## Suggested roles

1. **Claude — plan:** inspect the relevant source and propose a small
   implementation plan, affected files, edge cases, and acceptance criteria.
2. **GPT — implement:** make the agreed change in one branch or worktree,
   following the plan. Report changed files and how the behavior was verified.
3. **Gemini — independent review:** inspect the diff against the acceptance
   criteria. Look for regressions, missed edge cases, and gameplay or UI issues;
   report findings before suggesting unrelated improvements.

These are starting roles, not model-specific limitations. Rotate them when
useful, but keep one implementation owner per task.

## Handoff prompts

Give each model the same task description, acceptance criteria, and relevant
repository context.

**Planning**

> Inspect this repository and plan the requested game change. Do not edit files.
> Identify the relevant source files, implementation steps, acceptance
> criteria, and focused tests or manual checks. Respect the source/build
> relationship described in `game/README.md`.

**Implementation**

> Implement the agreed plan in the current branch. Make a focused change,
> preserve existing behavior outside the request, update the built
> `game/index.html` when source changes, and report the exact validation run.
> Do not add credentials or call external model APIs from the browser.

**Review**

> Review this diff only against the task and acceptance criteria. Do not edit
> files. Report only actionable issues introduced by the diff, with file and
> line references and the impact. If you find none, say so explicitly.

## Per-task checklist

- Agree on the task and acceptance criteria before implementation.
- Keep all implementation changes on one branch; use separate branches or
  worktrees if comparing alternative implementations.
- Ask the reviewer to inspect the final diff, not an earlier version.
- Resolve findings, rebuild the game if source changed, and verify the affected
  behavior before merging.
- Never put provider API keys in `index.html`, browser storage, or committed
  files. This workflow uses the models as development tools; it does not add
  AI services to the live game.

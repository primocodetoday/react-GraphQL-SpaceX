---
description: Conventional Commits, branch policy, and pull requests into develop
alwaysApply: true
---

# Commits

There is no Taskfile. The local gate is `npm test`, `npm run lint`, and `npm run build`. Pull requests run the same three commands in [`.github/workflows/ci.yml`](../.github/workflows/ci.yml).

## Format

Conventional Commits: `<type>(<scope>): <short description>`

```
feat(ui): show the launch patch when flickr is empty
```

## Types

| Type | Usage |
|------|-------|
| `feat` | New feature |
| `fix` | Bug fix |
| `refactor` | Refactoring without behavior change |
| `test` | Tests |
| `docs` | Documentation |
| `style` | Formatting, whitespace, no logic changes |
| `chore` | Tooling, deps, config |

## Scope

`ui`, `api`, `tests`, `repo`.

## Branch policy

The default branch is `develop`. Never land work directly on it. All changes reach `develop` only through a merged PR.

Before every commit or push, run `git branch --show-current`. If the result is `develop` or `master`, stop and create a feature branch first. `master` is a leftover branch, not the default.

```bash
git fetch origin develop
git checkout -b feature/<change> origin/develop --no-track
git branch -vv
```

`git branch -vv` must not show `[origin/develop]` on a feature branch. Push with an explicit refspec:

```bash
BR="$(git branch --show-current)"
git push -u origin "HEAD:refs/heads/$BR"
```

PR target is `develop`. Use `gh pr create --base develop`. Do not use GitHub MCP.

## When to commit

- The agent does not commit or push unless the user explicitly asks.
- When the user asks for a commit: propose a message, wait for approval, then commit.
- Docs-only changes (`*.md`, `ai/**`, `AGENTS.md`) skip the test/lint/build gate. Code or config does not.
- On gate failure, fix and re-run. Do not use `--no-verify` unless the user asks.
- Subject line says why, not a file list. No tool attribution in the message.

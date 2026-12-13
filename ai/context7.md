---
description: Use Context7 MCP for library documentation
alwaysApply: true
---

# Documentation — Context7

When working with libraries, frameworks, SDKs, or external APIs, fetch current documentation via Context7 MCP. Do not rely on training knowledge, even for React.

Server: `user-context7`. Tools: `resolve-library-id`, then `query-docs`.

## When to use

- package setup and configuration
- code generation using a specific library
- API reference, version migrations, breaking changes
- this app's stack: React, React Router, Vite, MUI, Emotion, styled-components, TypeScript, ESLint, Vitest, and any other dependency in `package.json`

## When not to use

- reviewing this repository's own code
- general programming concepts unrelated to a specific library
- project rules — see [commits.md](commits.md)
- Netlify on this repo — [netlify.md](netlify.md). The site is already linked; that file has the production branch and the update command.

## Steps

1. **`resolve-library-id`** — `libraryName` is the official name (`React Router`, not `react-router`). `query` is the user's full question.
2. **Pick an ID** — closest name, higher benchmark score, official source over a fork. The user does not need to pass `/org/project`; that form skips this step.
3. **`query-docs`** — `libraryId` from step 2, `query` scoped to one concept. Pass `language` (`TypeScript`) when writing code. Pass `version` from `package.json` when the project pins one (`^8.5.4` stays in `version`, not in the library id).
4. **Answer** from the fetched docs. Include the code example and the version Context7 actually served.

Limit: **max 3 `resolve-library-id` calls and max 3 `query-docs` calls per user question**.

## Rules

- Pass the **full question** as `query` — better doc fragment matching. One topic per `query-docs` call.
- Do not put secrets, credentials, or this repo's proprietary code in the query.
- Context7 does not replace this repo's rules.

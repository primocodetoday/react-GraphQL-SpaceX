# Agent

`AGENTS.md` is the entry. English. Read the matching file before acting. That file is binding.

SpaceX launch browser. React 19, TypeScript, Vite, MUI, React Router. Launch data comes from Launch Library 2 (`src/api/launches.ts`), not GraphQL.

## Hard rules

- No `any`. Type-only imports use `import type`. TypeScript stays on 6.x until `typescript-eslint` accepts 7 (`package.json`).
- Do not `git commit` or `git push` unless the user asks. Propose the message and wait. See [ai/commits.md](ai/commits.md).
- The default branch is `develop`. Do not commit or push on it. Use a feature branch; pull requests target `develop`.
- Before a commit that includes code or config: `npm test`, `npm run lint`, and `npm run build`. Pull requests run those in `.github/workflows/ci.yml`.
- Library, framework, or API usage: Context7 before writing code. See [ai/context7.md](ai/context7.md). Netlify for this repo: [ai/netlify.md](ai/netlify.md).
- GitHub is the `gh` CLI, not GitHub MCP.
- Import MUI components from `@mui/material/<Name>` and icons from `@mui/icons-material/<Name>`. Do not import the package barrel.
- Dates go through [src/format-launch.ts](src/format-launch.ts). Do not add Moment or another date library.
- Do not bring back Apollo, `graphql-tag`, PropTypes, or `@material-ui/*`.

## Guidelines

- [ai/frontend.md](ai/frontend.md) — screens, routing, MUI, styled-components. Read before changing UI.
- [ai/testing.md](ai/testing.md) — Vitest. Read before writing or changing tests.
- [ai/commits.md](ai/commits.md) — Conventional Commits, branch policy, pull requests (`alwaysApply`).
- [ai/context7.md](ai/context7.md) — current library docs via Context7 (`alwaysApply`).
- [ai/netlify.md](ai/netlify.md) — production deploys from `develop` on the linked Netlify site. Read before any Netlify, hosting, or deploy change.

## Layout

- `src/views` — route screens. `src/templates` — page chrome. `src/components/atoms` and `molecules` — pieces of a screen.
- `src/api/launches.ts` — Launch Library client and the `Launch` type the UI renders.
- `src/assets` — logo and fallback art.
- Entry: `src/index.tsx`. Routes: `src/views/Root.tsx`. Node: `.nvmrc`.

## Repo

- Follow the neighboring file. Reuse a component that already exists.
- Confirm the installed package version in `package.json` before using its API.
- A new dependency needs approval. A documentation file only when the user asks.
- A test beats a one-off verification script. `npm test` covers `src/api/launches.test.ts`.

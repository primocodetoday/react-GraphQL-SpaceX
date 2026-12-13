---
description: Vitest for the launch mapper and date formatting
alwaysApply: false
---

# Testing — Vitest

Read this before writing or changing tests. Runner: `npm test` from the repo root. One file: `src/api/launches.test.ts`.

## What to test

- `toLaunch` — Launch Library JSON becomes the `Launch` shape the cards render.
- `formatLaunchUtc` and `formatFromNow` — pass a fixed timestamp. Do not call `Date.now()` inside an assertion.

## Avoid

- A test that only asserts `true`.
- Asserting MUI class names or styled-components output.
- Real calls to Launch Library. The free tier is 15 requests per hour. Map a fixture.
- A new test runner. This repo uses Vitest.

Run the file after you change the mapper or the date helpers:

```bash
npx vitest run src/api/launches.test.ts
```

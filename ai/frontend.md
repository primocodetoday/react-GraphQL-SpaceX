---
description: React screens, React Router, MUI, and styled-components
alwaysApply: false
---

# Frontend

Read this before changing screens, routes, CSS, or UI.

Stack: React 19, TypeScript, Vite, React Router, MUI, Emotion, styled-components. Node is in `.nvmrc`. Dev server: `npm start`.

## Where it lives

- Entry: `src/index.tsx`. Routes: `src/views/Root.tsx`. Paths: `/pastmissions`, `/incomingmissions`, `/mission/:id`. `/` redirects to `/pastmissions`.
- Screens: `src/views`. Chrome: `src/templates/MainTemplate.tsx` and `src/components/molecules/Header.tsx`.
- Cards and links: `src/components/molecules`. Logo: `src/components/atoms/Logo.tsx`.
- Data: `usePastLaunches`, `useUpcomingLaunches`, and `useLaunch` from `src/api/launches.ts`. Each returns `loading` and `error`. While `loading`, render `Loader` from `src/components/atoms/Loader.tsx`. On `error`, render `LoadError` from that file. The UI renders the `Launch` type from `src/api/launches.ts`. Do not call Launch Library from a component.
- Launch Library free tier is 15 requests per hour per IP. The module cache is the session cache. Do not fetch the same URL from a second client.
- Dates: `formatLaunchUtc` and `formatFromNow` in `src/format-launch.ts`.
- CSS: `src/index.css` sets the black page. Layout that is not an MUI component stays in styled-components. MUI components take `sx` or their own props.
- MUI imports are one component per path (`@mui/material/Grid`, `@mui/icons-material/YouTube`). Grid columns use `size`, not `item` / `xs`.
- Assets: `src/assets`. Fallback art is `spacex_wall.webp`.

## How to style

- Page background stays black (`src/index.css`). List cards stay the default MUI paper. The mission detail card is transparent with white text so it sits on that background.
- Header actions are white contained buttons. Text on them stays black.
- Detail-page chips use a light outline. They sit on the black page, not on paper.

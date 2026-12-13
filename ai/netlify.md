---
description: Netlify production deploys from develop on the already-linked site
---

# Netlify

A push or merge to `develop` is the production release. The site is already linked. Start here, then run the two commands below. Done when `netlify status` shows this site and `build_settings.repo_branch` reads `develop`.

Official agent setup, if the CLI or login is missing: [https://netlify.ai](https://netlify.ai) and [the agent setup overview](https://docs.netlify.com/build/build-with-ai/agent-setup-guides/agent-setup-overview/).

## Project

| | |
| --- | --- |
| Name | `spacex-graphql-react` |
| URL | https://spacex-graphql-react.netlify.app |
| Site id | `8a4d9c07-836f-40f0-ad49-bcc57a5bd294` |
| Repo | `primocodetoday/react-GraphQL-SpaceX` |
| Production branch | `develop` |
| Branches that build | `develop` |
| Build | `npm run build` |
| Publish | `dist/` |

Node comes from `.nvmrc`. Run `netlify` outside the sandbox: the login is in the keychain and the CLI calls the Netlify API.

## Confirm, then set the branch

1. `netlify status --json`. Done when `linked` is true and `site-id` is the id in the table.
2. Set the production branch with `body.repo`, then read it back from `build_settings`. Done when `repo_branch` is `develop` and `allowed_branches` is `["develop"]`.

```bash
netlify api updateSite --data '{"site_id":"8a4d9c07-836f-40f0-ad49-bcc57a5bd294","body":{"repo":{"provider":"github","repo_path":"primocodetoday/react-GraphQL-SpaceX","repo_branch":"develop","allowed_branches":["develop"],"cmd":"npm run build","dir":"dist/","public_repo":true}}}'
```

```bash
netlify api getSite --data '{"site_id":"8a4d9c07-836f-40f0-ad49-bcc57a5bd294"}'
```

`body.repo.repo_branch` is the write that sticks. `build_settings.repo_branch` on update returns success and leaves the stored branch unchanged. The read-back is `build_settings` on `getSite`.

Keep this linked project. The build command and publish directory above are already the project settings.

## Skills and MCP

Both are user-level. This repository stays without `.agents/` and without `.cursor/mcp.json`. `netlify init` writes them into the project, so skip that command here.

Read the one skill the task needs, from `~/.agents/skills`:

- `netlify-deploy` — Git continuous deployment, production branch, Deploy Previews.
- `netlify-config` — `netlify.toml`, redirects, headers, env vars.

The MCP server is `netlify` in `~/.cursor/mcp.json`, URL `https://mcp.netlify.com/mcp`. It loads the next time Cursor starts. When that entry is missing, add it there. When a skill directory is missing under `~/.agents/skills`, install it there.

Git continuous deployment is the release. `netlify deploy --prod` from a feature branch is a one-off publish; the next push to `develop` replaces it. Use that command only when the user asks for a manual production deploy.

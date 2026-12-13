---
project: space-x
checked_at: 2026-12-13T19:35:04Z
health_status: critical-issues
context_type: brownfield
language_family: js
stack_assessment_available: false
checks_run:
  - lockfile
  - dependency_audit
  - outdated_deps
  - test_runner
  - ci_cd
  - configuration
audit_findings:
  critical: 1
  high: 18
  moderate: 9
  low: 3
test_runner_detected: false
ci_provider: null
recommended_fixes: 9
---

# Health check: space-x

React + Vite app (`package.json` name `space-x`, version 2.0.0). Plain JavaScript, no TypeScript. Apollo Client talks to `https://spacex-production.up.railway.app/`. Dependencies were last locked on 5 Dec 2023. `node_modules` is not present.

## Dependency Health

### Lockfile

Status: present (`package-lock.json`, lockfileVersion 3)
Package manager: npm

The lockfile pins exact versions. The install tree is missing, so nothing in the audit can be executed locally until dependencies are installed:

```bash
npm ci
```

### Security Audit

Tool: `npm audit --json`
Summary: 1 CRITICAL, 18 HIGH, 9 MODERATE, 3 LOW (31 total across 519 dependencies)
Direct vs transitive: 2 HIGH direct (`eslint`, `vite`), 1 MODERATE direct (`moment`). The CRITICAL finding and the other 16 HIGH findings are transitive. Most transitive HIGH advisories sit under the ESLint 6 / Vite 4 toolchain, not under the React runtime.

`npm audit fix` (without `--force`) can refresh packages inside the current semver ranges. It will not move ESLint 6 to 10 or Vite 4 to a patched release. Vite's vulnerable range is `<=6.4.3`, and this repo constrains Vite to `^4.1.5`.

#### CRITICAL findings

- **cross-spawn** 6.0.5 (pulled by `eslint`) and 7.0.3 (pulled by `execa`) — [GHSA-w3gc-668g-rf8f](https://github.com/advisories/GHSA-w3gc-668g-rf8f): command injection on Windows when the spawned command is not a plain program name, plus ReDoS in older advisories on the same package. Dev-toolchain only, not shipped as an app dependency. Fix: `npm audit fix` can move the `^6` and `^7` ranges to patched releases. Confirm with a second `npm audit`.

#### HIGH findings

- **eslint** 6.8.0 (direct) — vulnerable through `file-entry-cache` → `flat-cache` → `flatted` / `rimraf`, and through `inquirer`. No patched ESLint 6 or 7 release. Fix: upgrade to `eslint@10.17.0` (semver major; ESLint 9+ flat config, and `babel-eslint` is abandoned).
- **vite** 4.5.1 (direct) — [GHSA-c24v-8rfc-w8vw](https://github.com/advisories/GHSA-c24v-8rfc-w8vw): dev server `server.fs.deny` bypass on case-insensitive filesystems. The advisory range covers every Vite release through 6.4.3, including additional dev-server path and XSS advisories on the same package. Fix: upgrade Vite past 6.4.3. Current latest is 8.4.2, which also requires `@vitejs/plugin-react` past v3.
- **flatted** (transitive, via ESLint) — [GHSA-25h7-pfq9-p65f](https://github.com/advisories/GHSA-25h7-pfq9-p65f): unbounded recursion DoS in `parse()`. Fix: ESLint 10, same as above.
- **lodash** (transitive) — [GHSA-r5fr-rjxr-66jc](https://github.com/advisories/GHSA-r5fr-rjxr-66jc): code injection via `_.template` import key names (CVSS 8.1). Fix: `npm audit fix`.
- **postcss** (transitive) — [GHSA-6g55-p6wh-862q](https://github.com/advisories/GHSA-6g55-p6wh-862q): arbitrary file read via `sourceMappingURL` in CSS comments. Fix: `npm audit fix` if a compatible release exists inside the parent range; otherwise it clears only when Vite is upgraded.
- **rollup** (transitive, Vite's bundler) — [GHSA-gcx4-mw62-g8wm](https://github.com/advisories/GHSA-gcx4-mw62-g8wm): DOM clobbering gadget in bundled scripts. Fix: upgrade Vite so the locked Rollup moves past 3.29.5.
- **brace-expansion** (transitive) — [GHSA-mh99-v99m-4gvg](https://github.com/advisories/GHSA-mh99-v99m-4gvg): DoS via unbounded expansion. Fix: `npm audit fix`.
- **braces** (transitive) — [GHSA-grv7-fg5c-xmjg](https://github.com/advisories/GHSA-grv7-fg5c-xmjg): uncontrolled resource consumption. Fix: `npm audit fix`.
- **browserslist** (transitive) — [GHSA-c83g-rgw3-j3cx](https://github.com/advisories/GHSA-c83g-rgw3-j3cx): unbounded memory growth. Fix: `npm audit fix`.
- **js-yaml** (transitive) — [GHSA-52cp-r559-cp3m](https://github.com/advisories/GHSA-52cp-r559-cp3m): YAML merge-key CPU exhaustion. Fix: `npm audit fix`.
- **minimatch** (transitive) — [GHSA-7r86-cg39-jmmj](https://github.com/advisories/GHSA-7r86-cg39-jmmj): ReDoS. Fix: `npm audit fix`.
- **nanoid** (transitive) — [GHSA-xwg4-73v4-xw9w](https://github.com/advisories/GHSA-xwg4-73v4-xw9w): integer overflow. Fix: `npm audit fix`.
- **path-to-regexp** (transitive) — [GHSA-9wv6-86v2-598j](https://github.com/advisories/GHSA-9wv6-86v2-598j): backtracking regular expressions. Fix: `npm audit fix`.
- **picomatch** (transitive) — [GHSA-c2c7-rcm5-vvqj](https://github.com/advisories/GHSA-c2c7-rcm5-vvqj): ReDoS via extglob quantifiers. Fix: `npm audit fix`.
- **source-map-js** (transitive) — [GHSA-68fv-2mgg-jv7q](https://github.com/advisories/GHSA-68fv-2mgg-jv7q): event-loop DoS via source-map offsets. Fix: `npm audit fix`.
- **file-entry-cache**, **flat-cache**, **tmp** (transitive, ESLint 6 chain) — cache and temp-file advisories with no in-range ESLint fix. `tmp` is labeled HIGH by npm audit ([GHSA-52f5-9888-hmc6](https://github.com/advisories/GHSA-52f5-9888-hmc6)). Fix: ESLint 10.

#### MODERATE and LOW

MODERATE (9): `@babel/helpers`, `@babel/runtime`, `ajv`, `esbuild` (dev server request forgery, via Vite), `glob`, `micromatch`, **moment 2.29.4 (direct)** — [GHSA-4p3w-j4w9-5jqw](https://github.com/advisories/GHSA-4p3w-j4w9-5jqw) path traversal via a crafted locale name; fixed in 2.31.0 which is still moment 2.x, `rimraf`, `yaml`.

LOW (3): `@babel/core`, `external-editor`, `inquirer` (the last two follow the ESLint 6 chain).

### Outdated Dependencies

Packages with major version gaps: 13 direct packages.

`npm outdated --json` ran without `node_modules`, so it reported production dependencies only. Dev-dependency gaps below were checked with `npm view` against the lockfile.

Direct dependencies two or more majors behind:

- **lint-staged**: 10.5.4 → 17.7.0 (7 major versions behind)
- **husky**: 4.3.8 → 9.1.7 (5)
- **vite**: 4.5.1 → 8.4.2 (4)
- **eslint**: 6.8.0 → 10.17.0 (4)
- **@vitejs/plugin-react**: 3.1.0 → 6.3.1 (3)
- **graphql**: 14.7.0 → 17.1.0 (3)
- **react**: 17.0.2 → 19.3.1 (2)
- **react-dom**: 17.0.2 → 19.3.1 (2)
- **react-router-dom**: 5.3.4 → 7.18.7 (2)

One major behind, still a breaking bump: `@apollo/client` 3.8.8 → 4.3.11 (in-range update on v3 is 3.14.1), `styled-components` 5.3.11 → 6.7.0, `prettier` 2.0.4 → 3.10.2, `eslint-config-airbnb` 18.2.1 → 19.0.4.

`@material-ui/core` and `@material-ui/icons` are already at the last published release (4.12.4 / 4.11.3). That package line stopped. The successor is `@mui/material` 9.6.0, which is a rename and an API migration, not an `npm update`.

In-range updates that do not change the major, and that `npm outdated` already wants:

- `@apollo/client` 3.8.8 → 3.14.1
- `graphql-tag` 2.12.6 → 2.13.0
- `moment` 2.29.4 → 2.31.0 (also clears the direct MODERATE advisory)

`babel-eslint` 10.1.0 is the final release. The replacement parser is `@babel/eslint-parser`.

## Test Suite

Test runner: not detected
Tests found: 0
Test execution: not attempted

⚠ No test runner detected. The agent cannot verify its own changes. `.eslintrc` sets `env.jest: true`, and `.gitignore` ignores `/coverage`, but Jest is not a dependency and there are no `*.test.js` / `*.spec.js` files. `package.json` scripts are only `start`, `build`, and `serve`.

Recommended: add Vitest, which matches the existing Vite setup.

```bash
npm install -D vitest
```

Then add `"test": "vitest run"` to `package.json` scripts and put at least one test next to a view (for example `src/views/Root.test.jsx`) so `npm test` fails when the app fails to render.

## CI/CD

Provider: not detected
Configuration: not found

| Stage      | Status | Notes                                           |
|------------|--------|-------------------------------------------------|
| Lint       | ✗      | ESLint exists locally; no pipeline runs it      |
| Test       | ✗      | No test runner and no pipeline                  |
| Build      | ✗      | `vite build` exists as a script only            |
| Type check | ✗      | JavaScript project; no `tsc`                    |
| Security   | ✗      | No `npm audit` step, no Dependabot config       |

ℹ No CI/CD configuration detected. README links a Netlify site (`spacex-graphql-react.netlify.app`) and `.netlify/` holds local CLI state, which `.gitignore` already excludes. There is no `netlify.toml` and no GitHub Actions workflow. A local test runner matters more for day-to-day changes than a pipeline does.

## Configuration

### High severity

No high-severity configuration-file gaps. `.gitignore` is present. This is a JavaScript project, so there is no `tsconfig.json` to put into strict mode. PropTypes are the current type check.

### Medium severity

- **No `lint` or `test` script** — ESLint and Prettier are configured (`.eslintrc`, `.prettierrc`), and Husky 4 runs them on pre-commit through `lint-staged`, but only when dependencies are installed. `package.json` also still has a Create React App leftover (`eslintConfig.extends: "react-app"`) beside the Airbnb config in `.eslintrc`. An agent running `npm test` or `npm run lint` has nothing to call. Fix: add scripts after the toolchain upgrade, for example `"lint": "eslint src"` and `"test": "vitest run"`.

### Low severity

- **`.editorconfig`** — missing, and `.gitignore` lists `.editorconfig`, so adding the file would leave it untracked. Fix: delete the `.editorconfig` line from `.gitignore`, then add a file with `indent_style = space`, `indent_size = 2`, and `end_of_line = lf` to match Prettier.
- **`.env.example`** — missing. `src/` does not read `import.meta.env` or `process.env`; the GraphQL URL is hardcoded in `src/views/Root.jsx`. Add an example file only when that URL moves into configuration.

Formatter and linter files are present: `.prettierrc` (single quotes, trailing commas, print width 80) and `.eslintrc` (Airbnb + Prettier, parser `babel-eslint`).

## Stack Assessment Cross-Reference

No stack-assessment.md found. Run /10x-stack-assess for quality-gate analysis.

## Recommended Fixes

### 1. Install the locked tree

**Impact**: With `node_modules` absent, the app does not start, the pre-commit hook cannot run, and an agent cannot check a change.
**Severity**: high
**Effort**: quick (< 5 min)
**Fix**:

```bash
npm ci
```

### 2. Apply fixes that stay on the current majors

**Impact**: Clears the CRITICAL `cross-spawn` advisory and the direct `moment` advisory, plus transitive packages whose patched release still satisfies the parent range. Leaves the React 17 UI alone, so the running app should keep its current behavior.
**Severity**: critical
**Effort**: moderate (15–30 min)
**Fix**:

```bash
npm ci
npm audit fix
npm install moment@2.31.0 @apollo/client@3.14.1 graphql-tag@2.13.0
npm audit
```

Review the lockfile diff. Do not add `--force`. If `vite` or `eslint` are still reported, that is expected — those need the major upgrades below.

### 3. Add a test runner before further upgrades

**Impact**: React 19, Router 7, Apollo 4, Vite 8, and MUI 9 all change APIs. Without a single automated check, an agent cannot tell a successful upgrade from a broken screen.
**Severity**: high
**Effort**: moderate (15–30 min)
**Fix**:

```bash
npm install -D vitest
```

Add `"test": "vitest run"` to `package.json`. Cover one render of the root view and one GraphQL document module so later upgrades have a signal.

### 4. Move Vite off the vulnerable 4.x line

**Impact**: The dev server advisories (file disclosure, XSS in bundled output) stay open on every Vite 4, 5, and 6 release through 6.4.3. `npm audit fix` cannot leave `^4.1.5`.
**Severity**: high
**Effort**: significant (> 1 hour)
**Fix**:

Upgrade on a branch, together with the React plugin. Latest as of this check: `vite@8.4.2` and `@vitejs/plugin-react@6.3.1`. Re-read `vite.config.js` against that major's config docs, then run `npm run build` and `npm test`. A smaller jump (Vite 6.4.4 or 7.x) is enough to leave the `<=6.4.3` range if Vite 8 fights the current React 17 app — do that only as a conscious intermediate pin, then re-audit.

### 5. Replace ESLint 6

**Impact**: ESLint 6 is the root of the direct HIGH finding and of several transitive HIGH findings (`flatted`, `flat-cache`, `file-entry-cache`, `tmp`, `inquirer`). `babel-eslint` will not parse a modern config.
**Severity**: high
**Effort**: significant (> 1 hour)
**Fix**:

Replace `babel-eslint` with `@babel/eslint-parser`, move `.eslintrc` to ESLint's flat config (`eslint.config.js`), and install `eslint@10`. Drop the unused `eslintConfig` block in `package.json`. `eslint-config-airbnb@19` may not support ESLint 10 — check its peer dependency and switch config style if peers fail. Husky 4's `husky.hooks` block in `package.json` does not work on Husky 9; update Husky and lint-staged in the same change or the pre-commit hook silently stops running.

### 6. Plan the runtime major upgrades as their own change

**Impact**: These are the libraries the UI actually imports. Updating them in one shot, on a repo with zero tests, will mix breaking API changes with no way to see which bump broke a screen.
**Severity**: medium
**Effort**: significant (> 1 hour)
**Fix**:

Do this after fixes 1–3, one library family at a time:

| Package | Locked | Latest | Why it is separate |
|---------|--------|--------|--------------------|
| `react`, `react-dom` | 17.0.2 | 19.3.1 | New root API and hook behavior |
| `react-router-dom` | 5.3.4 | 7.18.7 | v6+ replaced `<Switch>` / `useHistory` |
| `@apollo/client` | 3.8.8 | 4.3.11 | v4 is a major; v3.14.1 is the safe stop |
| `graphql` | 14.7.0 | 17.1.0 | Must move with Apollo, not alone |
| `styled-components` | 5.3.11 | 6.7.0 | Transient props and bundler changes |
| `@material-ui/*` | 4.12.4 | `@mui/material@9.6.0` | Package rename, theme and import path rewrite |

Suggested order: stay on the in-range Apollo 3.14.1 bump from fix 2, then React + React DOM, then React Router, then Apollo 4 with GraphQL 16 or 17, then styled-components, then MUI last (largest rewrite). After each step run `npm test` and `npm run build`.

### 7. Track `.editorconfig`

**Impact**: Small. Stops editors from fighting Prettier's indent and line endings.
**Severity**: low
**Effort**: quick (< 5 min)
**Fix**:

Remove the `.editorconfig` line from `.gitignore` and commit an `.editorconfig` that matches `.prettierrc` (spaces, indent 2, LF, final newline).

### 8. Add a CI workflow

**Impact**: Local scripts catch a change on one machine. CI catches it on every push. Secondary to a working local test command.
**Severity**: medium
**Effort**: moderate (15–30 min)
**Fix**:

Add `.github/workflows/ci.yml` that runs `npm ci`, `npm test`, `npm run lint`, and `npm run build` on pull requests. Add it after the test script and the ESLint upgrade exist, otherwise the workflow fails on day one.

### 9. Add an agent instruction file when implementation starts

**Impact**: `AGENTS.md` or `CLAUDE.md` is how an agent learns that this app is JavaScript + Vite, that the GraphQL URL lives in `src/views/Root.jsx`, and that MUI v4 imports must not be "fixed" to `@mui/material` mid-task.
**Severity**: low
**Effort**: moderate (15–30 min)
**Fix**:

Write it when the first implementation task starts, from the real scripts and folder layout (`src/views`, `src/components`, `src/graphql`). A stub written before the toolchain decisions above would document commands that do not exist yet.

## Summary

Health status: critical-issues

The app has a lockfile, Prettier, ESLint, and a small clear source tree (13 JS/JSX files). It does not have installed dependencies, a test runner, or a CI pipeline. `npm audit` reports 1 CRITICAL and 18 HIGH findings. Two HIGH findings are direct and both are the dev toolchain: ESLint 6.8.0 and Vite 4.5.1. The React 17 runtime is old (two majors behind, latest 19.3.1) but is not the package `npm audit` marks critical. Thirteen direct packages sit on an older major, and Material UI v4 has no further release under `@material-ui/*`.

Next step: install with `npm ci`, apply the in-range audit fixes (including `moment@2.31.0`), and add Vitest before any React, Router, Vite, ESLint, or MUI major upgrade.

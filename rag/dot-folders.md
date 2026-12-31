# Dot-folders and parameter folders

These directories configure automation, hooks, editors and agent behavior. They
are "parameter folders": change them to change how the repo is built, checked,
committed or edited.

## `.github/`

- `workflows/ci.yml` — CI workflow; runs on `workflow_dispatch` and on pushes to
  branches other than `master`/`main`/`canary`/`beta`. Delegates to the reusable
  `chlbri/node-github-actions/.github/workflows/ci-vp.yml@main`.
- `workflows/publish-NPM.yml` — Publish workflow on pushes to `beta`, `canary`,
  `main`, `master`; maps the branch to `type` (`beta`/`canary`/`latest`) and
  calls `publish-vp.yml@main` with `package: './packages/no-exist'` (a
  **placeholder** to point at the real package).
- `workflows/upgrade.yml` — Monthly (`cron: 0 4 1 * *`) and manual dependency
  upgrade via `upgrade.yml@main`.
- `instructions/` — Repository instruction files consumed by agents/tooling:
  - `copilot.instructions.md`
  - `organize-tests.instructions.md` (test-organization conventions used by the
    `organize-tests` skill).

## `.husky/`

Git hooks installed by the root `prepare` script (`husky`).

- `pre-commit` — currently runs `npm run p-q` (pretty-quick) and stages changes.
- `commit-msg` — reads the commit message, exits early when `_NO_CI` is present,
  otherwise runs `pnpm run ci`, stages changes, then loops in the background
  amending and re-running CI until the working tree is stable.
- `_/` — generated husky runtime shims (do not edit).

## `.zed/`

- `settings.json` — Zed editor configuration: Oxlint LSP (on-type, safe fixes),
  Oxfmt LSP (config path `./vite.config.ts`, on-save), organize-imports code
  action, and per-language formatters (`oxfmt`, plus `source.fixAll.oxc` for
  JS/TS/TSX). Prettier is disallowed for every language.

## `.vscode/`

- `settings.json` — Oxc as default formatter, format on save, Oxc lint enabled,
  search/watcher excludes, `npm.scriptRunner: "vp"`.
- `tasks.json` — folder-open task chain: `pull` → `vp:install` → `vp:lint` →
  `vp:test`.
- `extensions.json` — recommends `VoidZero.vite-plus-extension-pack`.

## `.devcontainer/`

- `devcontainer.json` — Node 24 ("javascript-node:24-bookworm") container with
  8 GB RAM / 3 CPUs, corepack pnpm bootstrap and `pnpm run ci:admin` on create;
  forwards ports 51204 (Vitest UI) and 11434 (Ollama); sets `NODE_ENV`,
  `NODE_OPTIONS` heap (~6 GB) and `PNPM_HOME`; installs a list of VS Code
  extensions and sets Oxc as formatter.

## `.agents/`

Agent skills and scratch plans.

- `skills/<name>/SKILL.md` — local agent skills (`analyze-tests`,
  `bump-versions`, `check-spacing`, `create-machine`, `create-plan`, `jsdoc`,
  `no-touch`, `organize-tests`, `rag`, `test-libs`, `translate`, `update-docs`,
  `modern-web-guidance`, …). See `.agents/skills/README.md`.
- TanStack-provided skills (`migrate-from-nextjs`, `migrate-from-react-router`,
  `react-router`, `react-start`, `router-query`) are symlinked by pnpm and
  ignored via `.agents/skills/.gitignore` — edit the source packages, not the
  symlinks.
- `plans/` — scratch plan output (kept via `.gitkeep`).

## Other generated/ignored folders

- `.pnpm-store/` — pnpm content-addressable store.
- `.coverage/` — Vitest coverage output (`packages/*/.coverage` too).
- `apps/tan-react/.output/`, `.nitro/`, `.tanstack/` — TanStack Start build
  artifacts (ignored by lint/format).
- `node_modules/` and per-package `node_modules/` — hoisted installs.

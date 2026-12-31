# Workflows and commands

## Typical commands

All tooling runs through Vite+'s `vp` CLI (see `AGENTS.md` for the full guide).

```bash
vp install            # install workspace dependencies
vp fmt                # format (Oxfmt, config from vite.config.ts)
vp run lint           # fmt + lint --fix (cached task)
vp test               # run Vitest (all projects)
vp run test:only      # silent test run (cached task)
vp run size           # size-limit on built package libs
vp run pack           # build packages that define a pack task
vp check              # format + lint + type check (per AGENTS.md checklist)
```

App commands (via root):

```bash
pnpm run tan-react:dev
pnpm run tan-react:build
pnpm run tan-react:preview
pnpm run tan-react:start
```

## Root CI scripts

| Script         | What it does                                                                                   |
| -------------- | ---------------------------------------------------------------------------------------------- |
| `ci`           | `vp install` → `pretest` → `lint` → `test:only` → `posttest` (`size`) → `fmt`, timed           |
| `ci:offline`   | Same as `ci` but installs `--offline`                                                          |
| `ci:nocache`   | Install → `vp run -r pack` → `pretest` → `fmt` → `lint --fix` → `vp test` → `posttest` → `fmt` |
| `ci:admin`     | `rm` (clean lockfile) → `up` (update deps) → `ci`, timed                                       |
| `ci:admin:off` | `rm` → offline install → `ci`                                                                  |
| `pretest`      | `vp run -r pretest` (recurses into packages, e.g. core packs first)                            |
| `posttest`     | `vp run size`                                                                                  |
| `rm`           | `pnpm clean --lockfile --yes`                                                                  |
| `up`           | `pnpm update -r ... --latest` (skips `solid-js`, coverage/ui)                                  |
| `generate:lib` | `vp run -r generate:lib`                                                                       |
| `rm:lib`       | `pnpm run -r rm:lib`                                                                           |

## Git hooks

- `pre-commit` runs pretty-quick.
- `commit-msg` runs `pnpm run ci` unless `_NO_CI` is in the message, then
  amends in a background loop until stable.

## GitHub Actions

- **CI** (`.github/workflows/ci.yml`): reusable `ci-vp.yml` on demand and on
  pushes to non-release branches.
- **Publish** (`.github/workflows/publish-NPM.yml`): reusable `publish-vp.yml`
  on pushes to `main`/`master`/`beta`/`canary`; branch selects the release
  channel. **Update the placeholder `package: './packages/no-exist'`** to the
  real package path before publishing.
- **Upgrade** (`.github/workflows/upgrade.yml`): monthly + manual dependency
  upgrade.

## Commit convention

`AGENTS.md` defines the Conventional Commits charter (English, `type(scope):
description`, max 50-char description, required signature
`@chlbri:bri_lvi@icloud.com`, optional `_NO_CI` flag). Commit messages are
validated by the `commit-msg` hook.

## Agent skills

Local skills live in `.agents/skills/` (catalog in `.agents/skills/README.md`).
Notable ones: `test-libs` (test exported libraries in isolation),
`bump-versions` (release version bumps), `update-docs` (changelog/readme),
`organize-tests` / `analyze-tests` / `check-spacing` (test conventions),
`rag` (this documentation set).

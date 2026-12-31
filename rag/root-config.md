# Root configuration

## `package.json` (root)

- Name `@bemedev/new-package-monorepo`, `private: true`, `type: module`.
- `engines.node: ">=24"`, `packageManager: "pnpm@12.31.0"`.
- Scripts groups:
  - CI / install: `ci`, `ci:offline`, `ci:nocache`, `ci:admin`, `ci:admin:off`.
  - Quality: `fmt` (`vp fmt`), `lint` (task in vite config), `test` (`vp test`),
    `test:ui` (`vp test watch --ui`), `pretest`, `posttest` (size), `p-q`
    (pretty-quick).
  - Workspace ops: `rm`, `up`, `rm:lib`, `generate:lib`, `config` (`vp i`),
    `rinit`, `prepare` (`husky`).
  - App: `tan-react:dev`, `tan-react:build`, `tan-react:preview`,
    `tan-react:start`.
- Shared `devDependencies` are all `catalog:`.

## `tsconfig.json` (base)

Shared strict TypeScript base: `strict`, `noImplicitReturns`,
`noFallthroughCasesInSwitch`, `noUnusedLocals`, `noUnusedParameters`,
`moduleResolution: Bundler`, `target: ESNext`, `isolatedModules`, `noEmit: true`,
types `vitest/globals` + `node`. Nested packages extend it
(`packages/core`, `packages/__tests__/project1`); `apps/tan-react` has its own
config with JSX and `~/*` paths.

## `vite.config.ts` (root)

Single source for tooling:

- **`fmt`** — Oxfmt options (single quotes, semi, printWidth 85, trailing commas,
  sorted imports, sorted Tailwind classes) and ignore patterns.
- **`lint`** — Oxlint with the `typescript` plugin and the custom `vite-plus`
  JS plugin (`vite-plus/prefer-vite-plus-imports`), type-aware checking,
  correctness category off, explicit rule list, TS overrides, and ignore
  patterns (`common_ignore`).
- **`resolve.tsconfigPaths: true`**.
- **`run.tasks`** — cached Vite Task commands:
  - `test:only` → `vp test --silent` (outputs `.coverage/**`).
  - `size` → `size-limit --silent`.
  - `lint` → `vp fmt && vp lint --fix`.
- **`test`** — Vitest: globals, typecheck enabled, `NODE_ENV=test`, coverage v8
  into `.coverage`, and projects:
  `packages/__tests__/project1/vite.config.ts`,
  `packages/core/vite.config.ts`,
  `apps/tan-react/vite.config.ts`.

## `.size-limit.ts`

Globs `packages/*/lib/**/*.js` and `.d.ts` (plus `packages/utils/*`,
`packages/plugins/*`), forcing a **10 kB** limit per file. Depends on the
packages having been built (`vp run pack`).

## `vitest.setup.ts`

Global setup/teardown: `teardown()` runs `vp fmt` so test runs leave the tree
formatted.

## `pnpm-workspace.yaml`

Defines workspace globs, `allowBuilds`, `update.ignoreDeps`, `nodeLinker`,
`minimumReleaseAge` (+ exclusions), `overrides`, the shared `catalog:`,
permission-scoped `skills`, and `skills.dirs: [.agents/skills]`. This file is
the single source of truth for dependency versions.

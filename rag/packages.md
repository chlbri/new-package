# Packages and apps

## `packages/core` — publishable library

- **Name:** `@bemedev/new-package-name-to-change` (placeholder — rename it).
- **Entry points:** `main` / `module` → `lib/index.js`, `types` →
  `lib/index.d.ts`; only `lib` and `package.json` are published (`files`).
- **Source:** `src/index.ts` currently exports a single `todo()` function.
- **Build:** `packages/core/vite.config.ts` uses
  `@bemedev/dev-utils/pack` (`vp pack` task, `root: 'src'`, sourcemaps + dts,
  strips node protocol) and excludes tests/fixtures from the emitted types.
  Output goes to `lib/`.
- **Scripts:** `pretest` runs `vp run pack`; `test:coverage` runs
  `vp test run`; `test` runs coverage with `--no-coverage`; `test:watch` runs
  `vp test`; `rm:lib` removes `./lib`; `publish:first` packs then publishes
  publicly.
- **Size limits:** 10 kB each for `lib/**/*.js` and `lib/**/*.d.ts` (declared
  in its `package.json` and enforced from root by `.size-limit.ts`).
- **Dev deps:** `@bemedev/dev-utils`, `@size-limit/file`, `size-limit`,
  `typescript`, `vite-plus` (all `catalog:`).
- **Tests:** tests live in `src/**/__tests__` / `*.test.ts` / `*.test-d.ts`
  (excluded from the build); the dedicated consumer test project is
  `packages/__tests__/project1`.

## `packages/__tests__/project1` — consumer test project

- **Name:** `project1`, not private, but no publish script — it exists to test
  the core package in a realistic consumer setup.
- **Relation:** depends on the core library via
  `"@bemedev/new-package-name-to-change": "workspace:^"`.
- **Source:** `src/project1.test.ts` (plus an `experimental.ts` scratch file).
- **Config:** `vite.config.ts` uses `defineProject` with
  `test.name: 'project1'`, `bail: 100`, `maxConcurrency: 100`, globals on.
  It is registered as a Vitest project in the root `vite.config.ts`.
- **Scripts:** `test`, `test:coverage`, `test:only`, `test:watch`, `rm:lib`.

## `apps/tan-react` — private TanStack Start app

- **Name:** `@bemedev/tan-react`, `private: true`.
- **Stack:** TanStack Start + TanStack Router + React 19 + TanStack Pacer +
  Tailwind CSS v4 + Nitro, built with Vite+ (`vp dev` / `vp build`).
- **Source layout:**
  - `src/routes/__root.tsx`, `src/routes/index.tsx` — route files.
  - `src/routeTree.gen.ts` — generated router tree (ignored by fmt/lint).
  - `src/router.tsx` — router setup.
  - `src/machines/counter.ts` — state machine used by the demo.
  - `src/components/MachineCounter.tsx`, `src/components/DebouncedSearch.tsx`
    — UI components.
  - `src/styles.css` — Tailwind entry.
- **Config:** `vite.config.ts` registers `tailwindcss()`, `tanstackStart`
  (`srcDirectory: 'src'`), `viteReact()`, and `nitro()`, dev server on port
  3000 with `tsconfigPaths`; `tsconfig.json` maps `~/*` → `./src/*`.
- **Scripts:** `dev`, `build` (`vp build && tsc --noEmit`), `preview`,
  `start` (`node .output/server/index.mjs`).
- **Root shortcuts:** `tan-react:dev`, `tan-react:build`, `tan-react:preview`,
  `tan-react:start`.

## Root workspace

- **Name:** `@bemedev/new-package-monorepo` (`private: true`, `type: module`).
- Shares devDependencies (`typescript`, `vite-plus`, `vitest`, `husky`,
  `size-limit`, `pretty-quick`, …) all through `catalog:`.
- Its scripts orchestrate install, test, lint, format, size checks and the app.
  See [workflows.md](./workflows.md).

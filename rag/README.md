# Repository overview

`@bemedev/new-package-monorepo` is a **pnpm workspace monorepo** driven by
**Vite+** (`vp`). It holds one publishable TypeScript library (`packages/core`),
a dedicated test workspace that consumes that library
(`packages/__tests__/project1`), and a private TanStack Start React application
(`apps/tan-react`). Formatting, linting, packing and testing are all configured
from the root `vite.config.ts`.

Stack: TypeScript, pnpm `12.31.0` (`nodeLinker: hoisted`), Node.js `>=24`,
Vite+ (`vite-plus`), Vitest, Oxlint/Oxfmt, size-limit.

## Contents

- [Monorepo layout and package relations](./monorepo.md)
- [Packages and apps](./packages.md)
- [Root configuration](./root-config.md)
- [Dot-folders and parameter folders](./dot-folders.md)
- [Workflows and commands](./workflows.md)

## Quick map

```
.
├── apps/tan-react/                # private TanStack Start demo app
├── packages/core/                 # publishable library to rename
├── packages/__tests__/project1/   # consumer test project (workspace:^)
├── pnpm-workspace.yaml            # workspace globs + catalog + settings
├── vite.config.ts                 # shared fmt / lint / run tasks / test config
├── tsconfig.json                  # base TS config
├── .size-limit.ts                 # bundle size checks for package libs
├── vitest.setup.ts                # global test setup / teardown formatting
├── .github/ .husky/ .zed/         # automation, hooks, editor config
├── .vscode/ .devcontainer/        # editor tasks and dev container
└── .agents/                       # local agent skills and plans
```

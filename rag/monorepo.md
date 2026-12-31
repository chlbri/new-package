# Monorepo layout and package relations

This repository **is a monorepo**. Workspace membership is declared in
`pnpm-workspace.yaml`:

```yaml
packages:
  - "apps/*"
  - "packages/core"
  - "packages/__tests__/*"
```

Note that `packages/core` is listed explicitly (there is no `packages/*` glob),
while `packages/__tests__/*` and `apps/*` are globs. Adding a new library under
`packages/` requires updating this file.

## Workspace members

| Path                          | Name                                  | Type        | Published            |
| ----------------------------- | ------------------------------------- | ----------- | -------------------- |
| `packages/core`               | `@bemedev/new-package-name-to-change` | Library     | yes                  |
| `packages/__tests__/project1` | `project1`                            | Test app    | no                   |
| `apps/tan-react`              | `@bemedev/tan-react`                  | Private app | no (`private: true`) |
| root (`package.json`)         | `@bemedev/new-package-monorepo`       | Root        | no (`private: true`) |

## Relations

```mermaid
graph LR
    root["@bemedev/new-package-monorepo (root)"]
    core["packages/core\n@bemedev/new-package-name-to-change"]
    test["packages/__tests__/project1"]
    app["apps/tan-react\n@bemedev/tan-react"]
    catalog["pnpm-workspace.yaml\ncatalog"]

    test -->|"workspace:^"| core
    core -->|"catalog:"| catalog
    test -->|"catalog:"| catalog
    app -->|"catalog:"| catalog
    root -->|"catalog:"| catalog
```

- `packages/__tests__/project1` consumes the core library through the local
  workspace protocol: `"@bemedev/new-package-name-to-change": "workspace:^"`.
  It is the integration/test consumer of the built `lib/`.
- `packages/core` and `apps/tan-react` are independent: the app does not import
  the core library today.
- All other third-party versions resolve from the shared catalog.

## Dependency conventions

1. **Every third-party dependency uses `catalog:`.** The actual version range is
   declared once in the `catalog:` block of `pnpm-workspace.yaml`
   (for example `"cmd-ts": "catalog:"`). Never hard-code a version in a nested
   `package.json`; add it to the catalog first.
2. **Local workspace packages use `workspace:^`** (see `project1`).
3. `overrides` pins `typescript: catalog:` and forces `vite:peer` / `vitest:peer`
   to `*`.
4. `nodeLinker: hoisted` makes pnpm use a flat `node_modules` layout.
5. `minimumReleaseAge: 300` delays adoption of freshly published packages; the
   `minimumReleaseAgeExclude` list allows the `@bemedev/*`, Vite+/`@voidzero-dev`,
   oxlint/oxfmt and vitest families to bypass that delay.
6. `update.ignoreDeps` excludes `typescript` from bulk updates.

## Placeholders to update

The template ships with placeholder metadata that must be replaced before
publishing:

- `packages/core/package.json`: `name` (`@bemedev/new-package-name-to-change`),
  `description`, `keywords` and `repository.url` contain TODO markers.
- `.github/workflows/publish-NPM.yml`: `package: './packages/no-exist'` points to
  a placeholder path that must match the real package directory.

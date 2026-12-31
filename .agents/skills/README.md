# Project Skills

Local skills live in `.agents/skills/<name>/SKILL.md`. Each folder name must match
the `name` field of its frontmatter.

## Local skills

| Skill                 | Purpose                                                                                            |
| --------------------- | -------------------------------------------------------------------------------------------------- |
| `analyze-tests`       | Measure inline length of `test()` candidates to choose single-line vs multi-line formatting        |
| `bump-versions`       | Bump the main packages together (patch, minor, major, pre-release, override, branch channels)      |
| `check-spacing`       | Detect blank-line spacing violations between consecutive `test()` calls                            |
| `create-machine`      | Create an example state machine and its page in the `docs/tan-react` site                          |
| `create-plan`         | Create an actionable plan from a prompt under the `no-touch` read-only policy                      |
| `jsdoc`               | Enforce comprehensive JSDoc documentation standards in TypeScript files                            |
| `modern-web-guidance` | Search modern web development best practices (synced from `modern-web-guidance`)                   |
| `no-touch`            | Enforce a strict read-only, no-modification policy on workspace files                              |
| `organize-tests`      | Apply the test-organization conventions from `.github/instructions/organize-tests.instructions.md` |
| `rag`                 | Generate a Markdown knowledge base documenting the repository structure in `rag/`                  |
| `test-libs`           | Test every exported library in an isolated temporary project outside the repo                      |
| `translate`           | Translate text file content to a target language while preserving code and formatting              |
| `update-docs`         | Update `CHANGELOG.md` and `README.md` after a version bump and sync `homepage` fields              |

## TanStack symlinks

These skills are symlinked into `node_modules` by pnpm and ignored via
`.agents/skills/.gitignore`:

- `migrate-from-nextjs`
- `migrate-from-react-router`
- `react-router`
- `react-start`
- `router-query`

Do not edit them directly; update the `@tanstack/*` packages instead.

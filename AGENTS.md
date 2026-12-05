# Rivunai contributor guidelines

## Project structure

Keep application and library code under `src/`. Create these directories when the
first file needs them.

| Path                   | Purpose                                                 |
| ---------------------- | ------------------------------------------------------- |
| `src/app/`             | App Router routes, layouts, and global styles.          |
| `src/components/site/` | Website components shared across routes.                |
| `src/registry/`        | Reusable Rivunai components and their supporting files. |
| `src/examples/`        | Demos that consume registry components.                 |
| `src/hooks/`           | Hooks shared across modules.                            |
| `src/lib/`             | Utilities shared across modules.                        |
| `src/types/`           | Types shared across modules.                            |

Keep route-specific files with their route and component-specific hooks, utilities,
and types with their component. Registry code must remain independent of website
and demo code.

## Coding

- Use strict TypeScript and four spaces for indentation. Avoid `any`; use `unknown` and narrow it when the input type is uncertain.
- Use kebab-case for filenames and directories, PascalCase for components and types, and camelCase for functions and variables. Prefix hooks with `use`. Follow Next.js conventions for framework files and route segments.
- Use `@/` for imports across source areas and relative imports within a module.
- Keep modules focused and readable. Reuse existing logic and extract shared code when it has a concrete purpose. Remove unused code and avoid speculative abstractions.

## Registry and component documentation

- Use `registry.json` for component metadata, file lists, install targets, and dependency requirements. Display canonical source and preserve declared version ranges. If reporting a resolved version, verify it against the lockfile or the consumer project used for testing.
- Keep previews and customization controls connected to the shipped component. Document only supported props, using the implementation's TypeScript types and defaults. Use tested React examples that import the real component. Avoid placeholder code and fabricated metadata, versions, or outputs.
- Build installation commands from the actual registry endpoint and supported package managers. Run the documented commands in fresh consumer projects and check that the installed examples build and work before marking an installation milestone complete.
- Before completing a component migration, verify the source and its mobile preview at 320px, 375px, 390px, and 430px. Exercise interactive states, check for unintended overflow or clipped controls, and verify that the desktop design still works.
- State which frameworks, package managers, and endpoints were tested. Distinguish local verification from publicly available functionality and label planned integrations explicitly.

## Git

- Verify each logical change before committing. Run `pnpm lint`, `pnpm typecheck`, and `pnpm build` for code or configuration changes.
- Create a small, meaningful commit after each verified logical change. Use Conventional Commits, such as `docs: define project structure`.
- Keep unrelated changes in separate commits. Push only when explicitly requested.

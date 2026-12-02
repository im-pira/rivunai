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

## Git

- Verify each logical change before committing. Run `pnpm lint`, `pnpm typecheck`, and `pnpm build` for code or configuration changes.
- Create a small, meaningful commit after each verified logical change. Use Conventional Commits, such as `docs: define project structure`.
- Keep unrelated changes in separate commits. Push only when explicitly requested.

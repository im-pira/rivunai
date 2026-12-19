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

## Migrate a component from the design repository

1. **Establish the baseline.** Review the original source, assets, and demo.
   Record the default appearance, responsive layout, interactive states, and
   animation timing, easing, and sequencing. Preserve these when porting.
   Compare against the original before finishing and report any necessary
   deviations. Verify that shipped artwork, fonts, and audio can be redistributed
   and include required notices.
2. **Port the distributable source.** Use `src/registry/<name>/` for the entry
   point and its styles, assets, hooks, and defaults. Follow the existing
   default-export and typed props pattern. Use `"use client"` where hooks or
   browser interactions require it. Expose useful configuration and callbacks
   through typed props while keeping defaults faithful to the original. Keep
   demo state and controls outside the registry.
3. **Register the item.** Add its metadata, categories, and all shipped files
   to root `registry.json`. Use install targets under
   `@components/rivunai/<name>/` and preserve relative import paths. Declare
   imported runtime packages in `dependencies`, tooling in `devDependencies`,
   and required registry items in `registryDependencies`. Use full item URLs
   for published Rivunai dependencies. Add packages the site itself needs to
   `package.json` with pnpm and keep the lockfile in sync. Preserve declared
   ranges and verify resolved versions before reporting them.
4. **Wire the preview and docs.** Add `src/examples/<name>.tsx` with a working
   import of the registry entry. In `src/app/(workspace)/components/[name]/`,
   register the preview in `page.tsx`, use the shared `ComponentPreview`, and
   add supported props, defaults, and usage notes to `component-notes.ts`.
   Connect customization, reset, and replay where applicable to the shipped
   component. The detail page reads canonical files and the example for its
   code tabs. Derive install commands from the manifest's public URL.
5. **Verify the result.** Compare the original and port on desktop, then check
   the shipped component and its mobile preview at 320px, 375px, 390px, and
   430px. Exercise interactive states and relevant pointer, touch, and keyboard
   inputs. Check for unintended overflow, clipped controls, and animation
   regressions. Run `pnpm lint`, `pnpm typecheck`, and `pnpm build`. The build
   runs `pnpm registry:build` and generates the Git-ignored `public/r/` payloads.
   Before calling an installation milestone complete, run the documented
   commands against the intended endpoint in fresh consumers and verify that
   the installed examples build and work. Report the frameworks, package
   managers, and endpoints tested, distinguishing local checks, public
   availability, and planned integrations.

## Git

- Verify each logical change before committing. Run `pnpm lint`, `pnpm typecheck`, and `pnpm build` for code or configuration changes.
- Create a small, meaningful commit after each verified logical change. Use Conventional Commits, such as `docs: define project structure`.
- Keep unrelated changes in separate commits. Push only when explicitly requested.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

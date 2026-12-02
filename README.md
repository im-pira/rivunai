# Rivunai

Rivunai is an open-source animated React component library in development.

## Local development

Use Node.js 20.9 or later and pnpm.

```sh
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000) to view the app.

## Brand identity

Rivunai uses a temporary white logo traced from the supplied reference. The
website favicon and reusable `Logo` component share the same SVG. Verify usage
rights for the reference and traced logo before public launch.

## Design tokens

The website defaults to dark. Set `data-theme="light"` or `data-theme="dark"` on
the root element to select a palette.

- Use semantic colors such as `bg-surface`, `text-muted-foreground`, and
  `border-border`. Pair `bg-accent` with `text-accent-foreground`.
- Use the matching hover and active colors for surfaces and accents. Use
  `outline-focus-ring` to color visible focus outlines.
- Use the system sans-serif stack, `text-body` for body copy, and `text-heading`
  for primary headings.
- Use Tailwind spacing utilities on the 4px grid, `rounded-control` for controls,
  and `rounded-panel` for panels.

## Component registry

The root [registry.json](registry.json) is the shadcn manifest.
[Distributable source](src/registry/) lives under `src/registry/<item-name>/`,
with supporting files alongside each item.

- List each shipped file in the item’s `files` array with its path, registry
  type, and an installation target where needed.
- Declare other registry items in `registryDependencies`. Use full item URLs
  for Rivunai dependencies once published. Bare names resolve to built-in
  shadcn items.
- Declare npm runtime packages in `dependencies` and tooling packages in
  `devDependencies`.

Run `pnpm registry:build` after editing the manifest or source. The shadcn CLI
rebuilds the catalog and item JSON in `public/r/`, served by Next.js at
`/r/registry.json` and `/r/<item-name>.json`. These generated files are ignored
by Git. The generator replaces the entire output directory on each run.
`pnpm build` generates them before compiling the site.

### Distribution verification

shadcn CLI 4.23.1 installed the temporary `test-button` from Rivunai's local
`/r/test-button.json` endpoint into separate Next.js 16.4.6 and Vite 8.4.1 React
projects. Both production builds passed. The button appeared in Next.js's
prerendered HTML and in the Vite production preview's DOM in headless Chrome.
The temporary projects and button were removed after verification.

## Checks

```sh
pnpm lint
pnpm typecheck
pnpm build
```

## License

[MIT](LICENSE)

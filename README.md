# Rivunai

Rivunai is an open-source animated React component library in development.

## Local development

Use Node.js 20.9 or later and pnpm.

```sh
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000) to view the app.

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

## Checks

```sh
pnpm lint
pnpm typecheck
pnpm build
```

## License

[MIT](LICENSE)

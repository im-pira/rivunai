# Rivunai

Animated React components distributed as source files through a shadcn
registry. MIT licensed.

Live site: <https://rivunai.vercel.app>

## Install a component

Your project needs React 19, Tailwind CSS v4, and the `@/` import alias. See
[Getting Started](https://rivunai.vercel.app/docs) for Next.js and Vite setup.

```sh
npx shadcn@4.23.1 init -d   # only if the project has no components.json
npx shadcn@4.23.1 add https://rivunai.vercel.app/r/delete-button.json
```

| Method                                                       | Status    |
| ------------------------------------------------------------ | --------- |
| [CLI](https://rivunai.vercel.app/docs/cli)                   | Available |
| [Manual](https://rivunai.vercel.app/docs/manual)             | Available |
| [AI Assistant](https://rivunai.vercel.app/docs/ai-assistant) | Available |
| [MCP](https://rivunai.vercel.app/docs/mcp)                   | Available |

AI Assistant means the Copy Prompt button on each component page, tested with
Claude Code only. MCP uses the official shadcn MCP server, also tested with
Claude Code only. A machine-readable summary is served at
[/llms.txt](https://rivunai.vercel.app/llms.txt).

## Local development

Use Node.js 22 (see `.nvmrc`) and pnpm.

```sh
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000) to view the app.

### Sign in

Sign in with GitHub or Google is optional; the site works without any of this.
To use it locally, create a Postgres database and its tables:

```sh
createdb rivunai_test
psql -d rivunai_test -v ON_ERROR_STOP=1 -f db/schema.sql
```

Then set these in `.env.local`, which Git ignores:

| Name                   | Value                                              |
| ---------------------- | -------------------------------------------------- |
| `DATABASE_URL`         | The database's connection string                   |
| `BETTER_AUTH_URL`      | The site's address, such as http://localhost:3000  |
| `BETTER_AUTH_SECRET`   | A random value, for example `openssl rand -hex 32` |
| `GITHUB_CLIENT_ID`     | From a GitHub OAuth app                            |
| `GITHUB_CLIENT_SECRET` | From the same app                                  |
| `GOOGLE_CLIENT_ID`     | From a Google OAuth web client                     |
| `GOOGLE_CLIENT_SECRET` | From the same client                               |

The callback addresses are `/api/auth/callback/github` and
`/api/auth/callback/google` on the same site address.

### GitHub starring

Configure a GitHub App with **Starring** user permission set to **Read and write**
and **Metadata** repository permission set to **Read-only**.
Install the app on the repository owner's account and select `im-pira/rivunai`
under **Only select repositories**. User authorization alone does not grant the
app access to the repository for star and unstar requests.
Set its user authorization callback to `/api/github-star/callback` on the
`BETTER_AUTH_URL` origin. For local development, the full callback is
`http://localhost:3000/api/github-star/callback`. Set the app's client ID and
secret as `GITHUB_STAR_CLIENT_ID` and `GITHUB_STAR_CLIENT_SECRET` in
`.env.local` or the deployment environment, then restart or redeploy the app.
These are separate from the credentials used to sign in to Rivunai.

Visitors sign in to Rivunai and authorize the GitHub App before toggling a star.
Rivunai refreshes expiring GitHub user tokens while the connection is valid.
Connections created before refresh support need to be renewed once after expiry.
If GitHub denies a write, check the app registration and the user’s authorization
for the selected account. The server logs GitHub’s request ID, HTTP status, and
required permissions for denied requests.

## Design tokens

The website defaults to dark. Set `data-theme="light"` or `data-theme="dark"` on
the root element to select a palette.

- Use semantic colors such as `bg-surface`, `text-muted-foreground`, and
  `border-border`. Pair `bg-accent` with `text-accent-foreground`.
- Use the matching hover and active colors for surfaces and accents. Use
  `outline-focus-ring` to color visible focus outlines.
- Use Tailwind spacing utilities on the 4px grid, `rounded-control` for controls,
  and `rounded-panel` for panels.

### Website palette

| Role                       | Color     |
| -------------------------- | --------- |
| Website background (dark)  | `#0C0C0C` |
| Primary brand accent       | `#FACC15` |
| Muted gold hero background | `#82764B` |
| Halftone pattern           | `#50472C` |

## Typography

Geist is the default for headings and prose. Geist Mono is used for code. Both
are self-hosted through `next/font` and licensed under the SIL Open Font
License 1.1. See the [bundled license notice](licenses/geist-ofl.txt).

These conventions follow computed styles from the
[UIBrik homepage](https://uibrik.com/) and
[installation guide](https://uibrik.com/docs/installation). Sizes below assume
a 16px root.

| Role            | Utility                | Size                 | Weight | Line height | Tracking |
| --------------- | ---------------------- | -------------------- | ------ | ----------- | -------- |
| Display heading | `text-display`         | 28–76px              | 500    | 1.05        | −0.055em |
| Section heading | `text-heading`         | 32–52px              | 500    | 1.08        | −0.045em |
| Compact heading | `text-heading-compact` | 28–40px              | 500    | 1.1         | −0.04em  |
| Body            | `text-body`            | 16px                 | 400    | 24px        | Normal   |
| Lead            | `text-lead`            | 16px, 18px from `sm` | 400    | 1.625       | −0.01em  |
| Code block      | `pre` defaults         | 13px                 | 400    | 24px        | Normal   |

For documentation titles and section headings, use `text-3xl` and `text-xl`
respectively, both with `font-semibold tracking-tight`. Use
`text-base font-medium` for documentation subheadings. Inline code uses the
same family and size as code blocks and inherits the surrounding line height.

## Component registry

The root [registry.json](registry.json) is the shadcn manifest. Its `homepage`
field is the single place the public URL is set. Pages, commands, prompts,
metadata, and `llms.txt` read it through [src/lib/site.ts](src/lib/site.ts).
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
by Git. Generation validates the manifest and stages the new catalog and
payloads before replacing the existing output.
`pnpm build` generates them before compiling the site.

### Distribution verification

Tested against `https://rivunai.vercel.app` on 7 December 2026 with
shadcn 4.23.1 and Node.js 22:

- **CLI:** all 13 components added with `pnpm dlx` to fresh Next.js 16.5.1 and
  Vite 8 projects. Both production builds passed and all 13 rendered in Chrome
  without console errors.
- **Other package managers:** Delete Button added to a fresh Vite project with
  npm, Yarn 4, and Bun.
- **Manual:** the documented steps followed in new Next.js and Vite projects for
  Knob, Wallet Holder, Location Tracking, and Delete Button. Both builds passed
  and the components rendered.
- **AI Assistant:** the copied prompt run in Claude Code, in a Next.js project
  with `components.json` and a Vite project without it. Both builds passed.
- **MCP** (8 December 2026): Claude Code 2.1.168 with the official shadcn MCP
  server (`shadcn@latest`, then 4.24.1), set up with shadcn 4.23.1 and pnpm in
  fresh Next.js 16.5.1 projects. Listing, searching, and installing Delete
  Button worked, and the installed button built and worked in Chrome. Other
  clients, package managers, and Vite were not tested.

NFT Card and Camera Control Panel use code-drawn artwork, and Retro Skeuomo
uses original loops. The Profile Card sample portrait comes from the original
showcase and its redistribution rights are not yet verified. Replace it with
`portraitSrc`.

Fonts bundled with Knob (Manrope) and Wallet Holder (Doppio One) are licensed
under the SIL Open Font License 1.1, with the notice installed beside them.
Wallet Holder embeds Google Fonts' Latin and Latin Extended files unmodified,
because "Doppio" is a Reserved Font Name.

## Checks

```sh
pnpm lint
pnpm typecheck
pnpm build
```

## License

[MIT](LICENSE)

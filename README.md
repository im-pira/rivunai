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
by Git. Generation validates the manifest and stages the new catalog and
payloads before replacing the existing output.
`pnpm build` generates them before compiling the site.

### Distribution verification

The full 13-component audit used four fresh React 19.2 projects with
Tailwind CSS 4.3.3. For each of Next.js 16.4.6 and Vite 8.4.1, one project
installed every item through `pnpm dlx shadcn@4.23.1 add` using the local
registry. A separate project used the documented manual source targets and
declared dependency ranges. All four production builds passed and rendered
all 13 components in Chrome.

The audit also matched generated file content to canonical source and checked
declared dependencies against imports. In Rivunai, Chrome exercised the CLI and
manual instructions, customization and reset controls, and replay on each
detail page. Responsive checks covered desktop, the 375px mobile preview, and
page widths of 320, 375, 390, and 430px.

Copy Component, Keyboard, Knob, GitHub Heatmap, and Location Tracking were
installed with `pnpm dlx shadcn@4.23.1 add <local registry item URL>` in fresh
Next.js 16.4.6 and Vite 8.4.1 React projects with Tailwind CSS v4. Both builds
passed for each item. Chrome verified the clipboard confirmation, key sounds,
dial rotation and embedded font, heatmap year selection and corner radius, and the
location attachment draft. These checks used the local registry. Location
Tracking provides a schematic map and a draft callback for the host application.

Retro Skeuomo was installed from the local `/r/retro-skeuomo.json` endpoint
with `pnpm dlx shadcn@4.23.1 add` in fresh projects created with
create-next-app 16.4.6 (Next.js 16.4.6, React 19.3.0, Tailwind CSS 4.3.3) and
create-vite (Vite 8.4.1, React 19.3.1, Tailwind CSS 4.3.5). Both production
builds passed, and headless Chrome at 1440px and 390px verified play, pause,
next, previous and automatic advance at the end of a track. Its sample
playlist is three short original loops that `loops.ts` renders as WAV data
URIs, with covers drawn as inline SVG. It needs no network access or media
files. Pass your own tracks by editing `tracks.ts`.

Pixel Button was installed from the local `/r/pixel-button.json` endpoint
with `pnpm dlx shadcn@4.23.1 add` in fresh Next.js 16.4.6 and Vite 8.4.1
React projects using Tailwind CSS v4. Both builds passed, and Chrome
verified the pixel wave and click callback.

NFT Card was installed from the local `/r/nft-card.json` endpoint with
`pnpm dlx shadcn@4.23.1 add` in fresh Next.js 16.4.6 and Vite 8.4.1 React
projects using Tailwind CSS v4. Both production builds passed, and Chrome
verified the embedded artwork and View asset callback. The original showcase
artwork needs redistribution rights verification before public release.
Use `artworkSrc` to supply your own image.

Profile Card was installed from the local `/r/profile-card.json` endpoint
with `pnpm dlx shadcn@4.23.1 add` in fresh Next.js 16.4.6 and Vite 8.4.1
React projects using Tailwind CSS v4. Both production builds passed, and
Chrome verified the portrait, animated frame, and member callback. The
embedded portrait comes from the original showcase. Its redistribution
rights still need verification before public release. Use `portraitSrc` to
supply your own image.

Camera Control Panel was installed from the local
`/r/camera-control-panel.json` endpoint with `pnpm dlx shadcn@4.23.1 add`
in fresh Next.js 16.4.6 and Vite 8.4.1 React projects using Tailwind CSS v4.
Both builds passed. Chrome verified the animated iris, mode selector,
exposure lock, lens dial, and embedded preview image.

Wallet Holder was installed from the local `/r/wallet-holder.json` endpoint
with `pnpm dlx shadcn@4.23.1 add` in fresh Next.js 16.4.6 and Vite 8.4.1
React projects using Tailwind CSS v4. Both production builds passed, and
Chrome verified both card animations and the embedded leather texture.

Switch Button's two source files were installed from the local
`/r/switch-button.json` endpoint with `pnpm dlx shadcn@4.23.1 add` in fresh
Next.js 16.4.6 and Vite 8.4.1 React projects using Tailwind CSS v4. Both
production builds passed, and Chrome verified the original dimensions,
material styling, and 650 ms thumb transition. The switch adds no npm
dependencies to the consumer project.

Delete Button is the first published registry item. shadcn CLI 4.23.1 installed
it and its Lucide dependency from the local `/r/delete-button.json` endpoint into
fresh Next.js 16.4.6 and Vite 8.4.1 React projects configured with Tailwind CSS
v4. Both production builds passed. Headless Chrome verified the installed
button's styling, expansion, cancel action, animated confirmation, and reset.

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

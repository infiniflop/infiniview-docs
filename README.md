# Infiniview Docs

The developer guides at [docs.infiniview.dev](https://docs.infiniview.dev) cover GitHub reviews, configuration, evidence, account controls and integrations. The site uses the Next.js App Router, React, TypeScript, Tailwind CSS and local Geist fonts.

Use the Node version in `.node-version` and pnpm version in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3200](http://localhost:3200). The light theme shares colors and typography with the app and public site.

## Edit a guide

- Create or edit the page in `app/(docs)/`. Return `DocPage` with a title, description and table of contents. Match each section ID to its heading.
- Register the guide in `components/nav-config.ts` for navigation, search, the sitemap and Markdown mirrors. Set the share title in `lib/topics.ts`.
- If a path moves, redirect both the HTML and Markdown URLs in `next.config.ts`.
- After a title change, run the share renderer using the command at the top of `scripts/render-share.cjs` with the public site running locally. Commit the updated images and `lib/share-images.json`.

## Verify

```sh
pnpm build
pnpm typecheck
pnpm --package=@playwright/test@1.66.1 dlx -c 'NODE_PATH="$(dirname "$(dirname "$(which playwright)")")" playwright test -c tests'
```

The browser suite uses installed Chromium and WebKit binaries. It starts a production server on loopback and checks navigation, keyboard access, contrast, article links, redirects, metadata and Markdown.

## Markdown

Development and production builds generate `public/_docs/` from the registered pages. Run `pnpm docs:markdown` to refresh it while editing. The public paths are `/index.md`, each guide path with `.md`, the index at `/llms.txt` and the combined guide at `/llms-full.txt`. The docs origin allows search, AI input and training through its robots content signals.

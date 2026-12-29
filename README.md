# Infiniview Docs

Public product documentation for Infiniview, served at [docs.infiniview.dev](https://docs.infiniview.dev). User-facing docs live here, not in `../infiniview` or `../infiniview-web-frontend`.

## Stack

Next.js 16 (App Router), React 19, TypeScript 7, Tailwind CSS v4, Node.js 26.15.1 and pnpm 12.31.0.

## Development

```bash
pnpm install --frozen-lockfile
pnpm dev          # http://localhost:3200
```

## Verification

```bash
pnpm typecheck
pnpm build
```

## Adding a docs page

1. Create `app/(docs)/<slug>/page.tsx` and export a default component that returns `<DocPage href="/<slug>" title="…" toc={[…]}>…</DocPage>`.
2. Add the entry to `components/nav-config.ts` so it appears in the sidebar and Next/Prev pager.
3. Use `<Callout tone="info|warn|ok">` for highlighted notes, fenced `<pre><code>` blocks for endpoints and YAML, and `<table>` for short comparison content.
4. Run `pnpm typecheck` before opening a PR.

## Machine-readable docs

The dev and build commands generate Markdown from each registered article, including its title, examples, tables, and FAQ answers. The home page is available at `/index.md`, other pages at their path plus `.md`. Read `/llms.txt` for the index or `/llms-full.txt` for the complete text. To refresh mirrors while the dev server is running, run `pnpm docs:markdown`. Generated files live under `public/_docs/`.

The docs-origin `/robots.txt` allows search, AI input and AI training on the docs (`ai-train=yes`), including for the named training crawlers. See the [Content Signals vocabulary](https://contentsignals.org/).

## Repo layout

- `app/(docs)/` contains one folder per documentation route. The Introduction lives at `app/(docs)/page.tsx`.
- `components/` contains `DocPage`, `Callout`, sidebar, topbar, search, theme toggle.
- `components/nav-config.ts` is the single source of truth for sidebar groups and the page order.
- `lib/utils.ts` provides the `cn()` helper for class merging.

## Theme

Dark background `#07080b`, lime accent `#d2fb5a`, Inter Tight body, JetBrains Mono for labels and code, square logo mark. The visual language must stay aligned with the marketing site under `../infiniview-web-frontend` with restrained bordered panels, mono section labels, grid background.

## Editing on GitHub

Every doc page has an "Edit on GitHub" link in the footer that targets `app/(docs)/<slug>/page.tsx` on the `main` branch.

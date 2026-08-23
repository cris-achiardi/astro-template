# astro-template

A deliberately bare [Astro](https://astro.build) starting point: a modern CSS reset, a base layout, and nothing else. Use it as a GitHub template for new sites.

## Getting started

Click **Use this template** on GitHub (or `gh repo create my-site --template <owner>/astro-template --clone`), then:

```sh
pnpm install
pnpm dev
```

## Commands

| Command        | Action                                    |
| -------------- | ----------------------------------------- |
| `pnpm dev`     | Start the dev server at `localhost:4321`  |
| `pnpm build`   | Build the production site to `./dist/`    |
| `pnpm preview` | Preview the build locally                 |
| `pnpm check`   | Type-check `.astro` and `.ts` files       |

## What's in here

```
.github/workflows/ci.yml   check + build on push and PR
public/                    static assets served as-is
src/layouts/BaseLayout.astro   html shell, takes a `title` prop
src/pages/index.astro      the only page
src/styles/reset.css       Josh Comeau's reset, vendored (edit freely)
src/styles/global.css      imports the reset; put design tokens here
```

Node version is pinned in `.nvmrc`, pnpm in `packageManager`.

## Adding things later

Astro ships Vite as its dev server and bundler, so there's no separate Vite install or config to manage. Integrations are one command:

```sh
pnpm astro add react
pnpm astro add tailwind
pnpm astro add sitemap
```

Each one installs its dependencies and wires itself into `astro.config.mjs`.

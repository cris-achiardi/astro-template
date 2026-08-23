# First run

You generated a site from [astro-template](https://github.com/cris-achiardi/astro-template). Nine
things still say "template". Work down the list, then **delete this file** — it is the last item for
a reason.

## 1. Set `site` in `astro.config.mjs`

Uncomment it and set your deployed origin, no trailing path:

```js
site: 'https://your-domain.com',
```

Do this one first. Until it is set, `BaseLayout` emits no canonical link, no `og:url` and no
`og:image`, and `pnpm astro add sitemap` will not run —
[ADR 0003](./docs/ADR/0003-absolute-url-metadata-requires-a-configured-site.md) explains why it
ships unset rather than guessed. Nothing will warn you if you skip it.

## 2. Rename the package

`package.json` → `"name": "astro-template"`. Lowercase, no spaces.

## 3. Replace the favicon

`public/favicon.svg` is a neutral placeholder — a rounded square with a dot. It is not your logo. It
swaps colour with `prefers-color-scheme`; keep that if you replace it with a monochrome mark.

There is deliberately no `favicon.ico`. Modern browsers use the SVG; Safari before 16.4 and some
crawlers still want an `.ico` or PNG set, so add one if either audience matters to you.

## 4. Rewrite the README

Title, description, and the "What's in here" block. It currently describes a template.

## 5. Decide what happens to `docs/documentation/`

Those five pages are written for someone who just clicked **Use this template** — they explain the
template, not your site. Rewrite them for your project or delete the directory. Do not leave them:
they will be the most confidently wrong documentation you own.

`docs/documentation/README.md` links to the ADRs, so fix or drop those links with it.

## 6. Keep `docs/ADR/`

The inherited records describe decisions **your site now owns**, not history from someone else's
repo. ADR 0001 is why your site has no default margins; it is true until you change it.

Number your own records from **0004** onward — do not renumber the existing ones, and supersede
rather than edit. [`docs/ADR/README.md`](./docs/ADR/README.md) has the rules.

## 7. Update or replace `LICENSE`

MIT, copyright Cris Morales. Change the holder, change the licence, or delete the file if the site
is private.

## 8. Check the toolchain still suits you

- `.nvmrc` pins Node 24; `package.json` pins pnpm via `packageManager`.
- `.npmrc` sets `engine-strict=true`, so an older Node refuses to install rather than failing later.
- `typescript` is held at `^6` on purpose —
  [ADR 0002](./docs/ADR/0002-typescript-is-pinned-to-the-6-x-line.md). Do not bump it without
  running `pnpm check`.

## 9. Delete this file

Along with its link from the README.

---

Then: `pnpm install && pnpm dev`, and `pnpm format:check && pnpm check && pnpm build` before your
first push.

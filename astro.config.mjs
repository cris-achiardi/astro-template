// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
// Astro bundles Vite as its dev server and build engine — no separate install.
// Add integrations with `pnpm astro add react` / `pnpm astro add tailwind`.
export default defineConfig({
	// Set this to the deployed origin, with no trailing path. It is the first thing
	// to do in a new site: canonical links, og:url, og:image and `astro add sitemap`
	// all need it, and BaseLayout omits them entirely until it is set.
	// See docs/ADR/0003-absolute-url-metadata-requires-a-configured-site.md
	// site: 'https://example.com',
});

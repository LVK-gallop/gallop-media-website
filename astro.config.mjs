// @ts-check
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { privacyComplete } from './src/data/privacy.ts';

// Production origin, used for canonical URLs, the sitemap and robots.txt. Override with PUBLIC_SITE_URL in Vercel.
const SITE_URL = process.env.PUBLIC_SITE_URL || 'https://www.gogalloping.com';

// Search engines may index the live site only (Vercel Production). Previews and local builds stay blocked.
// Setting PUBLIC_ALLOW_INDEXING in Vercel to anything but "true" blocks the live site again.
if (process.env.VERCEL_ENV === 'production') process.env.PUBLIC_ALLOW_INDEXING ||= 'true';

// Facts the sitemap needs about each blog post, read from its frontmatter (content collections aren't available here).
const BLOG_DIR = new URL('./src/content/blog/', import.meta.url);
const posts = new Map(
  readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const frontmatter = readFileSync(new URL(file, BLOG_DIR), 'utf8').split(/^---\s*$/m)[1] ?? '';
      const field = (/** @type {string} */ name) => frontmatter.match(new RegExp(`^${name}:\\s*["']?([^"'\\s]+)`, 'm'))?.[1];
      return [`/blog/${file.replace(/\.md$/, '')}`, { canonical: field('canonicalUrl'), date: field('updatedDate') ?? field('pubDate') }];
    }),
);
const pathOf = (/** @type {string} */ url) => new URL(url).pathname.replace(/(.)\/$/, '$1');

// https://astro.build/config
export default defineConfig({
  // Blog posts are imported verbatim: keep the authors' own quotes and dashes.
  markdown: { smartypants: false },
  site: SITE_URL,
  // One address per page: /contact, never /contact/. vercel.json redirects the slash version.
  trailingSlash: 'never',
  integrations: [
    sitemap({
      // Only pages we want indexed: no utility pages, no unfinished privacy policy, and no post whose canonical is on another site.
      filter: (page) =>
        !/\/(404|thank-you)\/?$/.test(page) && (privacyComplete || pathOf(page) !== '/privacy') && !posts.get(pathOf(page))?.canonical,
      // Same address as the page's canonical. `lastmod` only where there is a real date: blog posts.
      serialize: (item) => {
        const path = pathOf(item.url);
        const date = posts.get(path)?.date;
        return { url: new URL(path, SITE_URL).href, ...(date && { lastmod: new Date(date).toISOString() }) };
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

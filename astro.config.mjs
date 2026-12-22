// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Production origin, used for canonical URLs, the sitemap and robots.txt. Override with PUBLIC_SITE_URL in Vercel.
const SITE_URL = process.env.PUBLIC_SITE_URL || 'https://www.gogalloping.com';

// https://astro.build/config
export default defineConfig({
  // Blog posts are imported verbatim: keep the authors' own quotes and dashes.
  markdown: { smartypants: false },
  site: SITE_URL,
  integrations: [
    sitemap({
      // Keep utility pages out of the sitemap.
      filter: (page) => !/\/(404|thank-you)\/?$/.test(page),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

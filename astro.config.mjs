// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Blog posts are imported verbatim: keep the authors' own quotes and dashes.
  markdown: { smartypants: false },
  vite: {
    plugins: [tailwindcss()]
  }
});
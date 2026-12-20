// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // The toolbar would sit on top of the navigation track.
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()]
  }
});
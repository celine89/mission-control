// @ts-check
import { defineConfig } from 'astro/config';

// Locally the site lives at http://localhost:4321/.
// On GitHub Pages the deploy workflow sets SITE_URL and SITE_BASE for you,
// so you don't need to change anything here.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.SITE_BASE || '/',
  markdown: {
    shikiConfig: { theme: 'github-dark-dimmed' },
  },
});

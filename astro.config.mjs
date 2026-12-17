// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// Deployed to GitHub Pages as a user site (repo: namanshetty29.github.io).
// If you deploy from a different repo name, set `base: '/<repo-name>'`.
export default defineConfig({
  site: 'https://namanshetty29.github.io',
  // Utility pages (share-card renderer, old redirect, résumé source) are left out of the sitemap.
  integrations: [sitemap({ filter: (page) => !/\/(og-card|overview|cv)\//.test(page) })],
});
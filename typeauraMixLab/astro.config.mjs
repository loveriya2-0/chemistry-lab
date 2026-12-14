import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Local development uses `/`. The GitHub Pages workflow sets SITE_URL and
// BASE_PATH because a project site is served from https://<owner>.github.io/<repo>/.
// When a custom domain is ready, point SITE_URL at it and leave BASE_PATH as `/`.
const site = process.env.SITE_URL ?? 'https://vlab.example.com';
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  build: {
    inlineStylesheets: 'auto',
  },
});

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Update `site` when the production domain is ready. It is used for
// canonical URLs, Open Graph tags and the sitemap.
export default defineConfig({
  site: 'https://vlab.example.com',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  build: {
    inlineStylesheets: 'auto',
  },
});

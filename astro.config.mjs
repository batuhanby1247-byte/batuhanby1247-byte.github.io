import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://batuhanby1247-byte.github.io',
  integrations: [sitemap()],
});

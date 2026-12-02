import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://markditoadcreative.com',
  trailingSlash: 'never',
  integrations: [sitemap()],
});

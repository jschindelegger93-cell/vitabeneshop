import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Bei Go-live auf die echte Domain umstellen (z. B. https://shop.vitabene.at)
export default defineConfig({
  site: 'https://vitabeneshop.netlify.app',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});

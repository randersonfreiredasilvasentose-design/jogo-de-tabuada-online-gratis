import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jogo-de-tabuada-online-gratis.pages.dev',
  integrations: [sitemap()],
});

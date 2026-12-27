// @ts-check
import { defineConfig } from 'astro/config';
import alpinejs from '@astrojs/alpinejs';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const excludedSitemapPaths = new Set(['/404', '/404.html', '/acceso-denegado', '/acceso-denegado/']);

// https://astro.build/config
export default defineConfig({
  site: 'https://astro-landing-template-kohl.vercel.app',
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    alpinejs({ entrypoint: '/src/scripts/alpine.ts' }),
    sitemap({
      filter: (page) => !excludedSitemapPaths.has(new URL(page).pathname),
    }),
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});

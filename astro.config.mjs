// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site as siteConfig } from './src/data/site.ts';

// https://astro.build/config
export default defineConfig({
  site: 'https://leonardostefanelli.com',
  i18n: {
    defaultLocale: 'it',
    locales: ['it', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.endsWith('/jago/about-you/') &&
        // Con il cartello "Coming soon" le sottopagine Jago non vanno in sitemap.
        !(siteConfig.jagoComingSoon && /\/jago\/.+/.test(page)),
      i18n: {
        defaultLocale: 'it',
        locales: { it: 'it-IT', en: 'en-GB' },
      },
    }),
  ],
});

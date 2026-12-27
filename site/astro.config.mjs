// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { rename, rm } from 'node:fs/promises';

// @astrojs/sitemap always writes sitemap-index.xml + sitemap-0.xml and has no single-file option, so
// after it runs, the one chunk becomes /sitemap.xml and the index goes.
// ponytail: assumes one chunk (under 45,000 URLs); drop this hook if the site ever outgrows that.
const singleSitemap = {
  name: 'single-sitemap',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      await rename(new URL('sitemap-0.xml', dir), new URL('sitemap.xml', dir));
      await rm(new URL('sitemap-index.xml', dir));
    },
  },
};

export default defineConfig({
  site: 'https://tic.kasvith.me',
  trailingSlash: 'ignore',
  vite: { plugins: [tailwindcss()] },
  // /og/ only exists to render public/og.png.
  integrations: [sitemap({ filter: (page) => !page.includes('/og/') }), singleSitemap],
  fonts: [
    { provider: fontProviders.fontsource(), name: 'Bricolage Grotesque', cssVariable: '--font-bricolage', weights: [500, 700, 800], styles: ['normal'], subsets: ['latin'] },
    // The red-pen notes on the guides' pictures.
    { provider: fontProviders.fontsource(), name: 'Reenie Beanie', cssVariable: '--font-hand', weights: [400], styles: ['normal'], subsets: ['latin'] },
  ],
});

// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { readFile } from 'node:fs/promises';
import { sitemapEntry } from './src/lib/sitemap.ts';

const dist = new URL('./dist/', import.meta.url);

// Production domain. Canonical, hreflang, OG and the sitemap depend on it.
// SITE_URL overrides it for local QA and preview builds.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://kurogan.com',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize: async (item) =>
        sitemapEntry(item, await readFile(new URL(`.${new URL(item.url).pathname}index.html`, dist), 'utf8')),
    }),
  ],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  build: { inlineStylesheets: 'auto' },
});

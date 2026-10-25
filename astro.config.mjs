// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Production domain (not bought yet). Canonical, hreflang, OG and the sitemap depend on it.
// SITE_URL overrides it for local QA and preview builds.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://kurogan.sk',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: { defaultLocale: 'sk', locales: { sk: 'sk-SK', en: 'en-GB' } },
    }),
  ],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  build: { inlineStylesheets: 'auto' },
});

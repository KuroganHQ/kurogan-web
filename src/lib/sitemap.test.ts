import { describe, expect, it } from 'vite-plus/test';
import { sitemapEntry } from './sitemap';

const page = (head: string) => `<!doctype html><html><head>${head}</head><body></body></html>`;

describe('sitemapEntry', () => {
  it('lists every hreflang alternate the page declares, with plain language codes', () => {
    const html = page(
      '<link rel="alternate" hreflang="sk" href="https://kurogan.com/sk/sluzby/softver-na-mieru/">' +
        '<link rel="alternate" hreflang="en" href="https://kurogan.com/services/custom-software/">' +
        '<link rel="alternate" hreflang="x-default" href="https://kurogan.com/services/custom-software/">' +
        '<link rel="alternate" type="application/rss+xml" href="/blog/rss.xml">',
    );
    expect(sitemapEntry({ url: 'https://kurogan.com/services/custom-software/' }, html)).toEqual({
      url: 'https://kurogan.com/services/custom-software/',
      links: [
        { lang: 'sk', url: 'https://kurogan.com/sk/sluzby/softver-na-mieru/' },
        { lang: 'en', url: 'https://kurogan.com/services/custom-software/' },
        { lang: 'x-default', url: 'https://kurogan.com/services/custom-software/' },
      ],
    });
  });

  it('drops pages marked noindex', () => {
    expect(sitemapEntry({ url: 'https://kurogan.com/blog/x/' }, page('<meta name="robots" content="noindex">'))).toBe(
      undefined,
    );
  });

  it('keeps a page without alternates as it is', () => {
    expect(sitemapEntry({ url: 'https://kurogan.com/x/' }, page(''))).toEqual({ url: 'https://kurogan.com/x/' });
  });
});

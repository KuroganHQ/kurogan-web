import { existsSync, globSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vite-plus/test';

const dist = new URL('../../dist/', import.meta.url);
const pages = existsSync(dist) ? globSync('**/*.html', { cwd: dist }) : [];

const meta = (html: string, key: string) =>
  html.match(new RegExp(`<meta (?:property|name)="${key}" content="([^"]*)"`))?.[1];

function size(file: Buffer) {
  if (file.readUInt32BE(0) === 0x89504e47) return [file.readUInt32BE(16), file.readUInt32BE(20)];
  for (let i = 2; i < file.length; i += 2 + file.readUInt16BE(i + 2)) {
    if (file[i + 1] >= 0xc0 && file[i + 1] <= 0xc3) return [file.readUInt16BE(i + 7), file.readUInt16BE(i + 5)];
  }
}

describe.skipIf(!pages.length)('og images in dist (run pnpm build first)', () => {
  it.each(pages)('%s points og:image and twitter:image at an existing 1200×630 image', (page) => {
    const html = readFileSync(new URL(page, dist), 'utf8');
    const image = meta(html, 'og:image')!;
    expect(meta(html, 'twitter:image')).toBe(image);
    expect(meta(html, 'og:image:alt')).toBeTruthy();
    expect([meta(html, 'og:image:width'), meta(html, 'og:image:height')]).toEqual(['1200', '630']);
    const file = readFileSync(new URL(`.${new URL(image).pathname}`, dist));
    expect(size(file)).toEqual([1200, 630]);
    for (const [, ld] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)) {
      const data = JSON.parse(ld);
      if (data['@type'] === 'Article' || data['@type'] === 'BlogPosting')
        expect(new URL(data.image).pathname).toBe(new URL(image).pathname);
    }
  });

  it('gives every topic page its own card', () => {
    const cards = pages
      .filter((p) => !/^(404|privacy|accessibility|sk\/(ochrana|vyhlasenie))/.test(p))
      .map((p) => meta(readFileSync(new URL(p, dist), 'utf8'), 'og:image'));
    expect(cards.every((c) => c?.includes('/og/'))).toBe(true);
    expect(new Set(cards).size).toBe(cards.length);
  });
});

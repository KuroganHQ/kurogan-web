import type { APIRoute, GetStaticPaths } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { backgroundFile, ogCards, type Card } from '../../lib/og';
import { ogCardPath } from '../../lib/schema';

const dataUrl = (file: string, type: string) => `data:${type};base64,${readFileSync(file).toString('base64')}`;
const font = (name: string) => dataUrl(join(process.cwd(), 'public/fonts', name), 'font/woff2');

const html = `<!doctype html>
<style>
  @font-face { font-family: A; src: url(${font('archivo-100_900-normal.woff2')}); font-weight: 100 900; }
  @font-face { font-family: A; src: url(${font('archivo-100_900-normal-ext.woff2')}); font-weight: 100 900; unicode-range: U+0100-017F; }
  * { margin: 0; }
  body { width: 1200px; height: 630px; overflow: hidden; position: relative; background: #111213; font-family: A; }
  img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  main { position: absolute; inset: 0; padding: 64px; display: flex; flex-direction: column;
    background: linear-gradient(90deg, #111213b3, #11121300 58%); }
  b { color: #f2f1ed; font-size: 22px; font-weight: 800; letter-spacing: 0.06em; }
  p { margin-top: 14px; max-width: 600px; color: #ff8a5e; font-size: 16px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; }
  h1 { margin-top: auto; width: 510px; color: #f2f1ed; font-size: 54px; line-height: 1.1; font-weight: 700; letter-spacing: -0.01em; }
  span { margin-top: 44px; color: #b4b5b2; font-size: 20px; }
</style>
<img alt="" /><main><b>KUROGAN</b><p></p><h1></h1><span>kurogan.com</span></main>`;

async function render(cards: Card[]) {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await page.setContent(html);
    const out = new Map<string, Uint8Array<ArrayBuffer>>();
    for (const card of cards) {
      await page.evaluate(
        async ({ bg, label, title }) => {
          const img = document.querySelector('img')!;
          const h1 = document.querySelector('h1')!;
          img.src = bg;
          document.querySelector('p')!.textContent = label;
          h1.textContent = title;
          h1.style.fontSize = '';
          await img.decode();
          await document.fonts.ready;
          for (let size = 54; size >= 40 && h1.offsetHeight > 4 * 60; size -= 2) h1.style.fontSize = `${size}px`;
          if (h1.offsetHeight > 4 * 60 || h1.scrollWidth > h1.clientWidth)
            throw new Error(`OG title does not fit: ${title}`);
        },
        {
          bg: dataUrl(backgroundFile(card.background), 'image/webp'),
          label: card.label,
          title: card.title.replace(/(?<=^|\s)(\p{L}) /gu, '$1\u00a0'),
        },
      );
      out.set(card.path, Uint8Array.from(await page.screenshot({ type: 'jpeg', quality: 86 })));
    }
    return out;
  } finally {
    await browser.close();
  }
}

const allCards = async () => [...(await ogCards('en')), ...(await ogCards('sk'))];
let rendered: Promise<Map<string, Uint8Array<ArrayBuffer>>> | undefined;

export const getStaticPaths = (async () =>
  (await allCards()).map((card) => ({
    params: { card: ogCardPath(card.path).slice('/og/'.length, -'.jpg'.length) },
    props: { card },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  rendered ??= allCards().then(render);
  return new Response((await rendered).get((props.card as Card).path), { headers: { 'Content-Type': 'image/jpeg' } });
};

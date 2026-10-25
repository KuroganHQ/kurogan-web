// Renders public/og.png, public/og-en.png and the PNG favicons. Run: node scripts/og.mjs
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';

const html = new URL('./og.html', import.meta.url).href;
const pub = (f) => fileURLToPath(new URL(`../public/${f}`, import.meta.url));
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
for (const [hash, out] of [
  ['', 'og.png'],
  ['?en', 'og-en.png'],
]) {
  await p.goto(html + hash);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: pub(out) });
}
const icon = await b.newPage({ viewport: { width: 180, height: 180 } });
await icon.goto(html);
for (const [size, out] of [
  [180, 'apple-touch-icon.png'],
  [32, 'favicon-32.png'],
]) {
  await icon.setViewportSize({ width: size, height: size });
  await icon.setContent(
    `<style>*{margin:0}</style><img src="${new URL('../public/favicon.svg', import.meta.url).href}" width="${size}" height="${size}">`,
  );
  await icon.waitForTimeout(100);
  await icon.screenshot({ path: pub(out) });
}
await b.close();

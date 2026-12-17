// Renders public/og-image.png (1200×630), the preview shown when the site is shared on LinkedIn & co.
// Uses the same self-hosted fonts and photo as the site. Usage: node scripts/generate-og-image.mjs
import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { chromium } from '@playwright/test';

import { BASE_PATH, SITE_URL } from '../site.config.mjs';

const root = path.resolve(import.meta.dirname, '..');
const dataUrl = async (file, type) =>
  `data:${type};base64,${(await readFile(path.join(root, file))).toString('base64')}`;

const [figtree500, figtree600, plexMono700, photo] = await Promise.all([
  dataUrl('src/fonts/figtree-latin-500-normal.woff2', 'font/woff2'),
  dataUrl('src/fonts/figtree-latin-600-normal.woff2', 'font/woff2'),
  dataUrl('src/fonts/ibm-plex-mono-latin-700-normal.woff2', 'font/woff2'),
  dataUrl('public/images/claudio-carchietti-480.jpg', 'image/jpeg'),
]);

const html = `<!doctype html><html><head><style>
@font-face { font-family: Figtree; font-weight: 500; src: url(${figtree500}) format('woff2'); }
@font-face { font-family: Figtree; font-weight: 600; src: url(${figtree600}) format('woff2'); }
@font-face { font-family: 'IBM Plex Mono'; font-weight: 700; src: url(${plexMono700}) format('woff2'); }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; background: #fff; font-family: Figtree, sans-serif; color: #0b0d12;
  display: flex; flex-direction: column; justify-content: center; padding: 0 88px; position: relative; }
.bar { position: absolute; left: 0; top: 0; bottom: 0; width: 20px; background: #245DE4; }
.row { display: flex; align-items: center; gap: 56px; }
img { width: 240px; height: 240px; border-radius: 50%; object-fit: cover; flex: none; }
h1 { font-family: 'IBM Plex Mono', monospace; font-weight: 700; font-size: 66px; line-height: 1.05; letter-spacing: -1px; }
.title { color: #245DE4; font-weight: 600; font-size: 40px; margin-top: 12px; }
.box { margin-top: 48px; background: #D3DEF9; border-radius: 22px; padding: 24px 32px; font-size: 25px; font-weight: 500; }
.code { font-family: 'IBM Plex Mono', monospace; font-weight: 700; color: #245DE4; font-size: 24px; margin-bottom: 18px; }
</style></head><body>
<div class="bar"></div>
<div class="row">
  <img src="${photo}" alt="">
  <div>
    <p class="code">// ${new URL(SITE_URL).host}${BASE_PATH}</p>
    <h1>Claudio Carchietti</h1>
    <p class="title">Senior Frontend Developer</p>
  </div>
</div>
<p class="box">Vue 3, Nuxt, TypeScript · Generative AI SaaS · Full stack with NestJS &amp; PostgreSQL</p>
</body></html>`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(root, 'public', 'og-image.png'), type: 'png' });
  console.log('✓ public/og-image.png');
} finally {
  await browser.close();
}

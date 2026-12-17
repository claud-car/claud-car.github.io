// Generates the four downloadable CVs for the website, WITHOUT the phone number.
//
// The single source of the CVs is CV_Claudio_Carchietti.html (kept outside this public repo,
// because it contains the phone number). This script opens it in headless Chromium, removes the
// phone number from the rendered page only, checks that it is really gone and prints each
// variant to PDF. The source file is never modified, so the PDFs Claudio sends by hand stay as they are.
//
// Usage:
//   npm run cv:pdf
//   CV_SOURCE_HTML="C:/path/to/CV_Claudio_Carchietti.html" npm run cv:pdf
import { existsSync } from 'node:fs';
import { mkdir, stat } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import { chromium } from '@playwright/test';

const root = path.resolve(import.meta.dirname, '..');
const source =
  process.env.CV_SOURCE_HTML ??
  path.join(os.homedir(), 'Desktop', 'Claudio Carchietti CV', 'CV_Claudio_Carchietti.html');
const outDir = path.join(root, 'public', 'cv');

/** Variant id in the source HTML -> file name on the website (must match src/content/index.ts). */
const VARIANTS = {
  'fe-en': 'Claudio_Carchietti_CV_Frontend_EN.pdf',
  'fe-it': 'Claudio_Carchietti_CV_Frontend_IT.pdf',
  'fs-en': 'Claudio_Carchietti_CV_Full_Stack_EN.pdf',
  'fs-it': 'Claudio_Carchietti_CV_Full_Stack_IT.pdf',
};

if (!existsSync(source)) {
  console.error(`CV source not found: ${source}\nSet CV_SOURCE_HTML to the path of CV_Claudio_Carchietti.html.`);
  process.exit(1);
}

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();

try {
  const page = await browser.newPage();
  for (const [variant, fileName] of Object.entries(VARIANTS)) {
    await page.goto(`${pathToFileURL(source).href}#${variant}`, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);

    const result = await page.evaluate(() => {
      // Top-level `const CONTATTI` of the source page lives in the global lexical scope.
      const phone = CONTATTI.telefono;
      const contacts = document.querySelector('.contatti');
      if (!phone || !contacts) return { ok: false, reason: 'phone or contacts line not found' };
      contacts.innerHTML = contacts.innerHTML.replace(` · ${phone}`, '');
      const digits = phone.replace(/\D/g, '');
      // Check what gets printed: the rendered text of the CV (the <script> source is never printed).
      const cv = document.getElementById('cv');
      const renderedText = cv ? cv.innerText : document.body.innerText;
      const leaked = renderedText.replace(/\D/g, '').includes(digits.slice(-7)) || renderedText.includes(phone);
      return { ok: !leaked, reason: leaked ? 'phone number still in the page' : '' };
    });
    if (!result.ok) throw new Error(`${variant}: ${result.reason}`);

    const target = path.join(outDir, fileName);
    await page.pdf({ path: target, format: 'A4', printBackground: true, preferCSSPageSize: true });
    const { size } = await stat(target);
    console.log(`✓ ${fileName} (${Math.round(size / 1024)} KB)`);
  }
} finally {
  await browser.close();
}

import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

// Tests never reach GoatCounter: when the build has a GOATCOUNTER_CODE, count.js is replaced by a
// stub that records calls in window.__counts, so real statistics are never polluted by CI.
const GOATCOUNTER_STUB = `window.__counts = []; window.goatcounter = { count: (vars) => window.__counts.push(vars) };`;

test.beforeEach(async ({ page }) => {
  await page.route('https://gc.zgo.at/**', (route) =>
    route.fulfill({ contentType: 'application/javascript', body: GOATCOUNTER_STUB }),
  );
});

const PAGES = [
  '/en/',
  '/it/',
  '/en/case-studies/generative-ai-saas-frontend/',
  '/it/case-studies/legaltech-case-management/',
];

async function expectNoAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
}

test.describe('accessibility (axe)', () => {
  for (const path of PAGES) {
    for (const colorScheme of ['light', 'dark'] as const) {
      test(`${path} in ${colorScheme} mode has no violations`, async ({ page }) => {
        await page.emulateMedia({ colorScheme });
        await page.goto(path);
        await expectNoAxeViolations(page);
      });
    }
  }
});

test('visitor journey: home → case study → Italian → CV download', async ({ page }) => {
  // Any failed request (e.g. a prefetch file missing from the export) or console error fails the test.
  const problems: string[] = [];
  page.on('response', (response) => {
    if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
  });
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(message.text());
  });

  await page.goto('/en/');
  await expect(page).toHaveTitle(/Claudio Carchietti/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Claudio Carchietti');

  // Open a case study from its card.
  await page.getByRole('link', { name: 'LegalTech case management for civil mediation' }).click();
  await expect(page).toHaveURL(/\/en\/case-studies\/legaltech-case-management\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('LegalTech case management for civil mediation');

  // Same page in Italian.
  await page.getByRole('link', { name: /Language: Italiano/ }).click();
  await expect(page).toHaveURL(/\/it\/case-studies\/legaltech-case-management\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'it');

  // Back home and download a CV.
  await page.getByRole('link', { name: 'Torna alla home' }).click();
  await expect(page).toHaveURL(/\/it\/#case-studies$/);
  const download = page.waitForEvent('download');
  await page.getByRole('link', { name: /Scarica CV Frontend, Italiano/ }).click();
  expect((await download).suggestedFilename()).toBe('Claudio_Carchietti_CV_Frontend_IT.pdf');

  expect(problems).toEqual([]);
});

test('keyboard: skip link moves focus to the main content', async ({ page }) => {
  await page.goto('/en/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
});

test('the four CV PDFs are published', async ({ request }) => {
  for (const file of [
    'Claudio_Carchietti_CV_Frontend_EN.pdf',
    'Claudio_Carchietti_CV_Frontend_IT.pdf',
    'Claudio_Carchietti_CV_Full_Stack_EN.pdf',
    'Claudio_Carchietti_CV_Full_Stack_IT.pdf',
  ]) {
    const response = await request.get(`/cv/${file}`);
    expect(response.status(), file).toBe(200);
    expect(response.headers()['content-type']).toContain('application/pdf');
  }
});

test('SEO: hreflang, canonical, JSON-LD, sitemap and robots', async ({ page, request }) => {
  await page.goto('/it/');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/it\/$/);
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', /\/en\/$/);
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute('href', /\/en\/$/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og-image\.png$/);

  const jsonLd = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}');
  expect(jsonLd).toMatchObject({ '@type': 'Person', name: 'Claudio Carchietti' });
  expect(JSON.stringify(jsonLd)).not.toMatch(/telephone/);

  expect(await (await request.get('/sitemap.xml')).text()).toContain('/it/case-studies/legaltech-case-management/');
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap:');
});

test('the site root forwards to a language', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/(en|it)\/$/);
});

test('no horizontal scrolling', async ({ page }) => {
  for (const path of PAGES) {
    await page.goto(path);
    const overflows = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflows, path).toBe(false);
  }
});

test('analytics (only when GOATCOUNTER_CODE is set): page views and CV downloads are counted', async ({ page }) => {
  await page.goto('/en/');
  const hasAnalytics = (await page.locator('script[src="https://gc.zgo.at/count.js"]').count()) > 0;
  test.skip(!hasAnalytics, 'Built without GOATCOUNTER_CODE: no analytics script, nothing to count.');

  const counts = () => page.evaluate(() => (window as unknown as { __counts: unknown[] }).__counts);
  await expect.poll(counts).toEqual([expect.objectContaining({ path: '/en/' })]);

  // Client-side navigation is counted as a new page view.
  await page.getByRole('link', { name: 'LegalTech case management for civil mediation' }).click();
  await expect
    .poll(counts)
    .toContainEqual(expect.objectContaining({ path: '/en/case-studies/legaltech-case-management/' }));

  // CV downloads are counted as events.
  await page.goto('/it/');
  const download = page.waitForEvent('download');
  await page.getByRole('link', { name: /Scarica CV Full Stack, English/ }).click();
  await download;
  await expect.poll(counts).toContainEqual({ path: 'cv-fullstack-en', event: true });
});

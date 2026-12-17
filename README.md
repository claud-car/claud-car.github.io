# claud-car.github.io

Personal website of **Claudio Carchietti**, Senior Frontend Developer in Milan: profile, experience, two case studies, downloadable CVs and contacts, in English and Italian.

**Live:** https://claud-car.github.io

The site is also a public code sample. My day-to-day work is in Vue; this repository shows how I structure, type, test and ship a React/Next.js project.

## Stack

| Area      | Choice                                                                      |
| --------- | --------------------------------------------------------------------------- |
| Framework | Next.js 16 (App Router), React 19, static export (`output: 'export'`)       |
| Language  | TypeScript in `strict` mode                                                 |
| Styling   | CSS Modules + design tokens in CSS custom properties, light and dark theme  |
| Fonts     | Figtree and IBM Plex Mono, self-hosted with `next/font/local`               |
| Tests     | Vitest + React Testing Library (unit), Playwright + axe-core (e2e and a11y) |
| Quality   | ESLint (`eslint-config-next`), Prettier, `tsc --noEmit`                     |
| CI/CD     | GitHub Actions → GitHub Pages, on every push to `main`                      |

No UI library, no client-side state, no cookies. Optional cookieless analytics with GoatCounter.

## Project structure

```
src/
  app/
    [lang]/                     # root layout + pages for /en and /it
      page.tsx                  # home: hero, about, experience, case studies, skills, CV, contact
      case-studies/[slug]/      # the two case study pages
    (root)/                     # `/`: forwards to /en/ or /it/ (no server, so no HTTP redirect)
    global-not-found.tsx        # bilingual 404.html
    sitemap.ts, robots.ts, icon.svg
  components/                   # one folder per component: Component.tsx + Component.module.css
  content/                      # typed EN/IT content (the only place with copy) + content rules tests
  lib/                          # URL helpers (basePath-aware) and SEO helpers (metadata, JSON-LD)
  styles/                       # global tokens and fonts
  fonts/                        # woff2 files (SIL OFL)
e2e/                            # Playwright journeys + axe checks, run against the static export
scripts/                        # images, CV PDFs, Open Graph image, post-build fix
public/                         # generated images, CV PDFs, og-image.png
site.config.mjs                 # SITE_URL and BASE_PATH: the only place to change the domain
```

## Key decisions

1. **Static export, no server.** A CV site has no per-request data, so every page is rendered at build time into plain HTML. It is fast, free to host on GitHub Pages and has nothing to patch. The trade-off: no middleware, so `/` picks the language with a tiny inline script plus `<noscript>` and link fallbacks.
2. **i18n with a `[lang]` root segment and typed content, no i18n library.** Two languages and a few hundred strings do not need a runtime library. All copy lives in `src/content/{en,it}.ts`, checked against one `Content` interface, so a missing translation is a type error. Each page sets `<html lang>`, canonical and `hreflang` alternates, and the language switch links to the same page in the other language.
3. **Server Components by default.** Navigation, the language switch and downloads are plain links. The only Client Component is the optional analytics loader, which also counts client-side navigations.
4. **Content rules are tested.** `src/content/content.test.ts` turns the publishing rules into tests: no phone number, dates matching the CV, a single role at Contents, no confidentiality disclaimers on the Contents case study.
5. **Accessibility is checked in CI.** axe runs on every page in light and dark mode, and a Playwright journey uses only roles and accessible names, so a missing label fails the build. The 404 and console-error check in the same journey guards the static export (see `scripts/flatten-segment-files.mjs`).

## Run it

Requires Node.js 22.

```bash
npm install
npm run dev          # http://localhost:3000/en/
npm run build        # static site in out/
npm run serve        # serve out/ on http://localhost:3000
```

## Test it

```bash
npm run lint
npm run typecheck
npm test                              # unit tests (Vitest)
npx playwright install chromium       # once
npm run build && npm run test:e2e     # e2e + axe on the built site, desktop and mobile
```

## Generated assets

These are committed, because their sources are not all in this repository:

| Command                              | Output                | Notes                                                                                                                                                                                          |
| ------------------------------------ | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `node scripts/generate-images.mjs`   | `public/images/*`     | Responsive WebP/JPEG versions of `assets/profile-photo.jpg`                                                                                                                                    |
| `npm run cv:pdf`                     | `public/cv/*.pdf`     | Prints the 4 CVs from my private CV source (`CV_SOURCE_HTML`, outside the repo) **without the phone number**, and fails if the number is still on the page. The source file is never modified. |
| `node scripts/generate-og-image.mjs` | `public/og-image.png` | 1200×630 social preview; re-run after changing the domain                                                                                                                                      |

## Analytics

Cookieless, anonymous visit counts with [GoatCounter](https://www.goatcounter.com): no cookies and no personal data, so no consent banner. Page views (including client-side navigations) and CV downloads (`cv-frontend-en`, `cv-fullstack-it`, …) are counted.

- Enable: set the repository variable `GOATCOUNTER_CODE` to your GoatCounter code (the `<code>` in `https://<code>.goatcounter.com`) and push.
- Disable: delete the variable. Without a code, no script is loaded and the footer says "No cookies, no tracking".
- E2E tests replace GoatCounter with a stub, so CI runs never add fake visits.

## Custom domain

The site is ready for a custom domain; only configuration changes.

1. **DNS** at your registrar, for an apex domain such as `example.dev`:
   - four `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - optionally four `AAAA` records for `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - a `CNAME` record for `www` → `claud-car.github.io`

   For a subdomain such as `www.example.dev`, a single `CNAME` record → `claud-car.github.io` is enough.

2. **GitHub:** add and verify the domain in your account settings (Settings → Pages → Verified domains), then in the repository set Settings → Pages → Custom domain, and enable **Enforce HTTPS** once the certificate is issued.
3. **Repository variables** (Settings → Secrets and variables → Actions → Variables):
   - `SITE_URL` = `https://example.dev` (used for canonical URLs, `hreflang`, sitemap, Open Graph and JSON-LD)
   - `CUSTOM_DOMAIN` = `example.dev` (the workflow writes it to `out/CNAME`)
   - `BASE_PATH` stays empty.
4. Locally, update the defaults in `site.config.mjs`, run `node scripts/generate-og-image.mjs` and push to `main`.

If the site ever moves to a project repository (for example `claud-car/portfolio`), set `BASE_PATH=/portfolio`: links and assets already go through the basePath-aware helpers in `src/lib/urls.ts`.

## License

Code: MIT. Text, photo and CVs: © Claudio Carchietti, all rights reserved. Fonts: SIL Open Font License (see `src/fonts`).

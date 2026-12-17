import type { CaseStudySlug, Locale } from '@/content';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://claud-car.github.io';
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Route path inside the app (no basePath): use with next/link. */
export function homePath(locale: Locale): string {
  return `/${locale}/`;
}

export function caseStudyPath(locale: Locale, slug: CaseStudySlug): string {
  return `/${locale}/case-studies/${slug}/`;
}

/** Path to a file in /public. next/link adds basePath on its own, plain <a>/<img> do not. */
export function assetPath(path: string): string {
  return `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Absolute URL, for canonical links, Open Graph, sitemap and JSON-LD. */
export function absoluteUrl(path: string): string {
  return `${SITE_URL}${assetPath(path)}`;
}

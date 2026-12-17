import type { MetadataRoute } from 'next';

import { CASE_STUDY_SLUGS, LOCALES, type Locale } from '@/content';
import { absoluteUrl, caseStudyPath, homePath } from '@/lib/urls';

export const dynamic = 'force-static';

function entry(pathFor: (locale: Locale) => string, priority: number): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(LOCALES.map((locale) => [locale, absoluteUrl(pathFor(locale))]));
  return LOCALES.map((locale) => ({
    url: absoluteUrl(pathFor(locale)),
    changeFrequency: 'monthly',
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...entry(homePath, 1),
    ...CASE_STUDY_SLUGS.flatMap((slug) => entry((locale) => caseStudyPath(locale, slug), 0.7)),
  ];
}

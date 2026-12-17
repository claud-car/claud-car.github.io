import { en } from './en';
import { it } from './it';
import {
  CASE_STUDY_SLUGS,
  LOCALES,
  type CaseStudy,
  type CaseStudySlug,
  type Content,
  type CvDownload,
  type Locale,
} from './types';

export * from './types';
export { PROFILE } from './profile';

const CONTENT: Record<Locale, Content> = { en, it };

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function isCaseStudySlug(value: string): value is CaseStudySlug {
  return (CASE_STUDY_SLUGS as readonly string[]).includes(value);
}

export function getContent(locale: Locale): Content {
  return CONTENT[locale];
}

export function getCaseStudy(locale: Locale, slug: CaseStudySlug): CaseStudy {
  const study = CONTENT[locale].caseStudies.items.find((item) => item.slug === slug);
  if (!study) throw new Error(`Missing case study "${slug}" for locale "${locale}"`);
  return study;
}

/** The other locale, used by the language switch and hreflang links. */
export function alternateLocale(locale: Locale): Locale {
  return locale === 'en' ? 'it' : 'en';
}

const CV_FILES: Record<CvDownload['variant'], Record<Locale, string>> = {
  frontend: {
    en: 'Claudio_Carchietti_CV_Frontend_EN.pdf',
    it: 'Claudio_Carchietti_CV_Frontend_IT.pdf',
  },
  fullstack: {
    en: 'Claudio_Carchietti_CV_Full_Stack_EN.pdf',
    it: 'Claudio_Carchietti_CV_Full_Stack_IT.pdf',
  },
};

/** The four downloadable CVs, with the current page's language first. */
export function getCvDownloads(locale: Locale): CvDownload[] {
  const content = CONTENT[locale];
  const order: Locale[] = [locale, alternateLocale(locale)];
  return (['frontend', 'fullstack'] as const).flatMap((variant) =>
    order.map((cvLocale) => ({
      variant,
      locale: cvLocale,
      label: variant === 'frontend' ? content.cv.frontend : content.cv.fullstack,
      languageLabel: cvLocale === 'en' ? 'English' : 'Italiano',
      file: CV_FILES[variant][cvLocale],
    })),
  );
}

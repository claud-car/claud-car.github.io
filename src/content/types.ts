export const LOCALES = ['en', 'it'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

/** A bullet with an optional bold lead-in, e.g. "**Quality:** testing with…". */
export interface Bullet {
  readonly title?: string;
  readonly text: string;
}

export interface Experience {
  readonly role: string;
  readonly company: string;
  readonly period: string;
  /** Machine-readable start date (YYYY-MM) for the <time> element. */
  readonly start: string;
  /** Machine-readable end date (YYYY-MM), omitted for current roles. */
  readonly end?: string;
  readonly note?: string;
  readonly description?: string;
  readonly stack?: readonly string[];
  readonly bullets: readonly Bullet[];
  /** Case study about this role, linked from the experience entry. */
  readonly caseStudy?: CaseStudySlug;
}

export interface SkillGroup {
  readonly title: string;
  readonly items: string;
}

export const CASE_STUDY_SLUGS = ['generative-ai-saas-frontend', 'legaltech-case-management'] as const;
export type CaseStudySlug = (typeof CASE_STUDY_SLUGS)[number];

/** A paragraph, optionally opened by a bold lead-in such as "**The problem.** …". */
export type Paragraph = string | { readonly lead: string; readonly text: string };

export interface CaseStudySection {
  readonly heading: string;
  readonly paragraphs?: readonly Paragraph[];
  readonly bullets?: readonly Bullet[];
}

export interface CaseStudy {
  readonly slug: CaseStudySlug;
  readonly title: string;
  readonly summary: string;
  readonly period: string;
  /** Where the project stands today, e.g. "being adopted". */
  readonly status?: string;
  readonly role: string;
  readonly stack: readonly string[];
  readonly highlights: readonly string[];
  readonly sections: readonly CaseStudySection[];
}

export type CvVariant = 'frontend' | 'fullstack';

export interface CvDownload {
  readonly variant: CvVariant;
  readonly locale: Locale;
  readonly label: string;
  readonly languageLabel: string;
  readonly file: string;
}

export interface Content {
  readonly locale: Locale;
  readonly meta: {
    readonly title: string;
    readonly description: string;
    readonly ogAlt: string;
  };
  readonly ui: {
    readonly skipToContent: string;
    readonly mainNav: string;
    readonly languageSwitch: string;
    readonly switchTo: string;
    readonly nav: {
      readonly about: string;
      readonly experience: string;
      readonly caseStudies: string;
      readonly skills: string;
      readonly cv: string;
      readonly contact: string;
    };
    readonly present: string;
    readonly stack: string;
    readonly readCaseStudy: string;
    readonly backToHome: string;
    readonly role: string;
    readonly period: string;
    readonly status: string;
    readonly download: string;
    readonly pdf: string;
    readonly photoAlt: string;
    readonly externalLink: string;
    readonly notFoundTitle: string;
    readonly notFoundText: string;
    readonly footer: string;
    readonly privacy: string;
    readonly privacyWithAnalytics: string;
  };
  readonly hero: {
    readonly title: string;
    readonly tagline: string;
    readonly profile: string;
    readonly location: string;
  };
  readonly about: {
    readonly heading: string;
    readonly paragraphs: readonly string[];
  };
  readonly experience: {
    readonly heading: string;
    readonly items: readonly Experience[];
  };
  readonly caseStudies: {
    readonly heading: string;
    readonly intro: string;
    readonly items: readonly CaseStudy[];
  };
  readonly skills: {
    readonly heading: string;
    readonly intro: string;
    readonly groups: readonly SkillGroup[];
    readonly educationHeading: string;
    readonly education: readonly Bullet[];
    readonly languagesHeading: string;
    readonly languages: string;
  };
  readonly cv: {
    readonly heading: string;
    readonly intro: string;
    readonly frontend: string;
    readonly fullstack: string;
  };
  readonly contact: {
    readonly heading: string;
    readonly intro: string;
    readonly email: string;
  };
}

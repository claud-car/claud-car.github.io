import type { Metadata } from 'next';

import { LOCALES, PROFILE, type Content, type Locale } from '@/content';

import { absoluteUrl } from './urls';

const OG_IMAGE = { url: absoluteUrl('/og-image.png'), width: 1200, height: 630 } as const;

interface PageMetadataInput {
  content: Content;
  /** Builds the page path for a locale, so hreflang alternates point at the same page. */
  pathFor: (locale: Locale) => string;
  title?: string;
  description?: string;
  type?: 'website' | 'profile' | 'article';
}

export function buildMetadata({ content, pathFor, title, description, type = 'website' }: PageMetadataInput): Metadata {
  const pageTitle = title ? `${title} · ${PROFILE.name}` : content.meta.title;
  const pageDescription = description ?? content.meta.description;
  const languages = Object.fromEntries(LOCALES.map((locale) => [locale, absoluteUrl(pathFor(locale))]));

  return {
    title: pageTitle,
    description: pageDescription,
    authors: [{ name: PROFILE.name, url: PROFILE.linkedin }],
    alternates: {
      canonical: absoluteUrl(pathFor(content.locale)),
      languages: { ...languages, 'x-default': absoluteUrl(pathFor('en')) },
    },
    openGraph: {
      type,
      title: pageTitle,
      description: pageDescription,
      url: absoluteUrl(pathFor(content.locale)),
      siteName: PROFILE.name,
      locale: content.locale === 'en' ? 'en_GB' : 'it_IT',
      alternateLocale: content.locale === 'en' ? ['it_IT'] : ['en_GB'],
      images: [{ ...OG_IMAGE, alt: content.meta.ogAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
      images: [OG_IMAGE.url],
    },
  };
}

/** schema.org Person, rendered as JSON-LD on the home pages. */
export function personJsonLd(content: Content) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PROFILE.name,
    jobTitle: content.hero.title,
    description: content.meta.description,
    url: absoluteUrl(`/${content.locale}/`),
    image: absoluteUrl('/images/claudio-carchietti-480.jpg'),
    email: `mailto:${PROFILE.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: PROFILE.city[content.locale],
      addressCountry: PROFILE.country,
    },
    sameAs: [PROFILE.linkedin, PROFILE.github],
    worksFor: { '@type': 'Organization', name: 'Contents' },
    knowsLanguage: ['it', 'en'],
    knowsAbout: ['Vue.js', 'TypeScript', 'Nuxt', 'Design systems', 'Generative AI', 'NestJS', 'PostgreSQL'],
  };
}

/** Serialises JSON-LD safely for a <script> tag (no `</script>` break-out). */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

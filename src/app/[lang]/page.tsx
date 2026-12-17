import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CaseStudyCards } from '@/components/CaseStudyCards/CaseStudyCards';
import { ContactLinks } from '@/components/ContactLinks/ContactLinks';
import { CvDownloads } from '@/components/CvDownloads/CvDownloads';
import { ExperienceList } from '@/components/ExperienceList/ExperienceList';
import { Hero } from '@/components/Hero/Hero';
import { Section } from '@/components/Section/Section';
import { SiteFooter } from '@/components/SiteFooter/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader/SiteHeader';
import { Skills } from '@/components/Skills/Skills';
import { alternateLocale, getContent, isLocale } from '@/content';
import { buildMetadata, personJsonLd, serializeJsonLd } from '@/lib/seo';
import { homePath } from '@/lib/urls';

import styles from './page.module.css';

export async function generateMetadata({ params }: PageProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return buildMetadata({ content: getContent(lang), pathFor: homePath, type: 'profile' });
}

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const content = getContent(lang);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(personJsonLd(content)) }} />
      <SiteHeader content={content} alternateHref={homePath(alternateLocale(lang))} isHome />
      <main id="main" tabIndex={-1} className={styles.main}>
        <Hero content={content} />

        <Section id="about" title={content.about.heading}>
          <div className={styles.prose}>
            {content.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Section>

        <Section id="experience" title={content.experience.heading}>
          <ExperienceList content={content} />
        </Section>

        <Section id="case-studies" title={content.caseStudies.heading} intro={content.caseStudies.intro}>
          <CaseStudyCards content={content} />
        </Section>

        <Section id="skills" title={content.skills.heading} intro={content.skills.intro}>
          <Skills content={content} />
        </Section>

        <Section id="cv" title={content.cv.heading} intro={content.cv.intro}>
          <CvDownloads content={content} />
        </Section>

        <Section id="contact" title={content.contact.heading} intro={content.contact.intro}>
          <ContactLinks content={content} variant="list" />
        </Section>
      </main>
      <SiteFooter content={content} />
    </>
  );
}

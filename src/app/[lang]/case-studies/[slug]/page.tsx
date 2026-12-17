import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { BulletList } from '@/components/BulletList/BulletList';
import { Icon } from '@/components/Icon/Icon';
import { SiteFooter } from '@/components/SiteFooter/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader/SiteHeader';
import { TagList } from '@/components/TagList/TagList';
import { CASE_STUDY_SLUGS, alternateLocale, getCaseStudy, getContent, isCaseStudySlug, isLocale } from '@/content';
import { buildMetadata } from '@/lib/seo';
import { caseStudyPath, homePath } from '@/lib/urls';

import styles from './page.module.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDY_SLUGS.map((slug) => ({ slug }));
}

async function resolve(params: PageProps<'/[lang]/case-studies/[slug]'>['params']) {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !isCaseStudySlug(slug)) notFound();
  return { lang, slug, content: getContent(lang), study: getCaseStudy(lang, slug) };
}

export async function generateMetadata({ params }: PageProps<'/[lang]/case-studies/[slug]'>): Promise<Metadata> {
  const { slug, content, study } = await resolve(params);
  return buildMetadata({
    content,
    pathFor: (locale) => caseStudyPath(locale, slug),
    title: study.title,
    description: study.summary,
    type: 'article',
  });
}

export default async function CaseStudyPage({ params }: PageProps<'/[lang]/case-studies/[slug]'>) {
  const { lang, slug, content, study } = await resolve(params);
  const { ui } = content;

  return (
    <>
      <SiteHeader content={content} alternateHref={caseStudyPath(alternateLocale(lang), slug)} isHome={false} />
      <main id="main" tabIndex={-1} className={styles.main}>
        <article className="container">
          <Link href={`${homePath(lang)}#case-studies`} className={styles.back}>
            <span className={styles.backIcon}>
              <Icon name="arrow" size={18} />
            </span>
            {ui.backToHome}
          </Link>

          <header className={styles.header}>
            <p className={styles.kicker} aria-hidden="true">
              {'// '}
              {content.caseStudies.heading}
            </p>
            <h1 className={styles.title}>{study.title}</h1>
            <p className={styles.summary}>{study.summary}</p>
            <dl className={styles.facts}>
              <div>
                <dt>{ui.role}</dt>
                <dd>{study.role}</dd>
              </div>
              <div>
                <dt>{ui.period}</dt>
                <dd>{study.period}</dd>
              </div>
              {study.status ? (
                <div className={styles.factsWide}>
                  <dt>{ui.status}</dt>
                  <dd>{study.status}</dd>
                </div>
              ) : null}
              <div className={styles.factsStack}>
                <dt>{ui.stack}</dt>
                <dd>
                  <TagList items={study.stack} label={ui.stack} />
                </dd>
              </div>
            </dl>
          </header>

          <div className={styles.body}>
            {study.sections.map((section) => (
              <section key={section.heading} className={styles.section}>
                <h2 className={styles.sectionTitle}>{section.heading}</h2>
                {section.paragraphs?.map((paragraph) =>
                  typeof paragraph === 'string' ? (
                    <p key={paragraph}>{paragraph}</p>
                  ) : (
                    <p key={paragraph.lead}>
                      <strong>{paragraph.lead}</strong> {paragraph.text}
                    </p>
                  ),
                )}
                {section.bullets ? <BulletList items={section.bullets} /> : null}
              </section>
            ))}
          </div>
        </article>
      </main>
      <SiteFooter content={content} />
    </>
  );
}

import Link from 'next/link';

import type { Content } from '@/content';
import { caseStudyPath } from '@/lib/urls';

import { Icon } from '../Icon/Icon';
import styles from './CaseStudyCards.module.css';

export function CaseStudyCards({ content }: { content: Content }) {
  return (
    <ul role="list" className={styles.grid}>
      {content.caseStudies.items.map((study) => (
        <li key={study.slug} className={styles.card}>
          <h3 className={styles.title}>
            <Link href={caseStudyPath(content.locale, study.slug)} className={styles.link}>
              {study.title}
            </Link>
          </h3>
          <p className={styles.period}>{study.period}</p>
          <p>{study.summary}</p>
          <ul className={styles.highlights}>
            {study.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          <p className={styles.cta} aria-hidden="true">
            {content.ui.readCaseStudy} <Icon name="arrow" size={18} />
          </p>
        </li>
      ))}
    </ul>
  );
}

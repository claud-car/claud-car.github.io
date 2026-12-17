import type { ReactNode } from 'react';

import styles from './Section.module.css';

interface SectionProps {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
}

/** Page section with the CV-style "// Title" heading. */
export function Section({ id, title, intro, children }: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={styles.section}>
      <div className="container">
        <h2 id={headingId} className={styles.title}>
          <span aria-hidden="true" className={styles.prefix}>
            {'// '}
          </span>
          {title}
        </h2>
        {intro ? <p className={styles.intro}>{intro}</p> : null}
        {children}
      </div>
    </section>
  );
}

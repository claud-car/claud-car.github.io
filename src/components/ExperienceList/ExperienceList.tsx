import Link from 'next/link';

import type { Content, Experience } from '@/content';
import { caseStudyPath } from '@/lib/urls';

import { BulletList } from '../BulletList/BulletList';
import { Icon } from '../Icon/Icon';
import { TagList } from '../TagList/TagList';
import styles from './ExperienceList.module.css';

function Period({ item }: { item: Experience }) {
  const [from, to] = item.period.split(' – ');
  return (
    <p className={styles.period}>
      <time dateTime={item.start}>{from}</time>
      {' – '}
      {item.end ? <time dateTime={item.end}>{to}</time> : to}
      {item.note ? ` · ${item.note}` : null}
    </p>
  );
}

export function ExperienceList({ content }: { content: Content }) {
  return (
    <ol role="list" className={styles.list}>
      {content.experience.items.map((item) => (
        <li key={`${item.company}-${item.start}`} className={styles.item}>
          <article aria-labelledby={`exp-${item.start}`}>
            <header className={styles.head}>
              <h3 id={`exp-${item.start}`} className={styles.role}>
                {item.role} <span className={styles.company}>· {item.company}</span>
              </h3>
              <Period item={item} />
            </header>
            {item.description ? <p className={styles.description}>{item.description}</p> : null}
            <BulletList items={item.bullets} />
            {item.stack ? (
              <div className={styles.stack}>
                <TagList items={item.stack} label={`${content.ui.stack}: ${item.company}`} />
              </div>
            ) : null}
            {item.caseStudy ? (
              <Link href={caseStudyPath(content.locale, item.caseStudy)} className={styles.caseStudy}>
                {content.ui.readCaseStudy}
                <span className="visually-hidden">: {item.company}</span>
                <Icon name="arrow" size={18} />
              </Link>
            ) : null}
          </article>
        </li>
      ))}
    </ol>
  );
}

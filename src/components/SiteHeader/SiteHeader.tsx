import Link from 'next/link';

import { PROFILE, alternateLocale, type Content } from '@/content';
import { homePath } from '@/lib/urls';

import styles from './SiteHeader.module.css';

interface SiteHeaderProps {
  content: Content;
  /** Same page in the other language. */
  alternateHref: string;
  /** On the home page the nav uses in-page anchors; elsewhere it links back to home. */
  isHome: boolean;
}

const SECTIONS = ['about', 'experience', 'caseStudies', 'skills', 'cv', 'contact'] as const;
const SECTION_IDS: Record<(typeof SECTIONS)[number], string> = {
  about: 'about',
  experience: 'experience',
  caseStudies: 'case-studies',
  skills: 'skills',
  cv: 'cv',
  contact: 'contact',
};

export function SiteHeader({ content, alternateHref, isHome }: SiteHeaderProps) {
  const { ui, locale } = content;
  const other = alternateLocale(locale);
  const home = homePath(locale);

  return (
    <header className={styles.header}>
      <a className={styles.skip} href="#main">
        {ui.skipToContent}
      </a>
      <div className={`container ${styles.inner}`}>
        <Link href={home} className={styles.brand}>
          {PROFILE.name}
        </Link>
        <nav aria-label={ui.mainNav} className={styles.nav}>
          <ul role="list" className={styles.links}>
            {SECTIONS.map((key) => {
              const hash = `#${SECTION_IDS[key]}`;
              return (
                <li key={key}>
                  {isHome ? <a href={hash}>{ui.nav[key]}</a> : <Link href={`${home}${hash}`}>{ui.nav[key]}</Link>}
                </li>
              );
            })}
          </ul>
        </nav>
        <Link href={alternateHref} hrefLang={other} lang={other} className={styles.lang} prefetch={false}>
          <span aria-hidden="true">{other.toUpperCase()}</span>
          <span className="visually-hidden">{`${ui.languageSwitch}: ${ui.switchTo}`}</span>
        </Link>
      </div>
    </header>
  );
}

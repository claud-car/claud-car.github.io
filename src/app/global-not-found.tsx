import type { Metadata } from 'next';

import { en } from '@/content/en';
import { it } from '@/content/it';
import { assetPath, homePath } from '@/lib/urls';
import { fontVariables } from '@/styles/fonts';

import '@/styles/globals.css';
import styles from './global-not-found.module.css';

// Served as 404.html for any URL that matches no route. Bilingual, since the language is unknown.
export const metadata: Metadata = {
  title: `${en.ui.notFoundTitle} · Claudio Carchietti`,
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <main className={`container ${styles.main}`}>
          <p className={styles.code} aria-hidden="true">
            {'// 404'}
          </p>
          <h1 className={styles.title}>{en.ui.notFoundTitle}</h1>
          <p>
            {en.ui.notFoundText} <a href={assetPath(homePath('en'))}>{en.ui.backToHome}</a>
          </p>
          <div lang="it" className={styles.it}>
            <h2 className={styles.title}>{it.ui.notFoundTitle}</h2>
            <p>
              {it.ui.notFoundText} <a href={assetPath(homePath('it'))}>{it.ui.backToHome}</a>
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}

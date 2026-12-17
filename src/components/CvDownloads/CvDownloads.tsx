import { getCvDownloads, type Content } from '@/content';
import { assetPath } from '@/lib/urls';

import { Icon } from '../Icon/Icon';
import styles from './CvDownloads.module.css';

export function CvDownloads({ content }: { content: Content }) {
  const downloads = getCvDownloads(content.locale);
  const variants = [
    { key: 'frontend', title: content.cv.frontend },
    { key: 'fullstack', title: content.cv.fullstack },
  ] as const;

  return (
    <div className={styles.grid}>
      {variants.map(({ key, title }) => (
        <div key={key} className={styles.group}>
          <h3 className={styles.title}>{title}</h3>
          <ul role="list" className={styles.buttons}>
            {downloads
              .filter((download) => download.variant === key)
              .map((download) => (
                <li key={download.file}>
                  <a
                    href={assetPath(`/cv/${download.file}`)}
                    download
                    className={styles.button}
                    hrefLang={download.locale}
                    data-goatcounter-click={`cv-${download.variant}-${download.locale}`}
                  >
                    <Icon name="download" />
                    <span>
                      {content.ui.download} <span className="visually-hidden">{title},</span>{' '}
                      <span lang={download.locale}>{download.languageLabel}</span>
                    </span>
                    <span className={styles.format}>{content.ui.pdf}</span>
                  </a>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

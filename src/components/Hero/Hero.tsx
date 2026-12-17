import { PROFILE, type Content } from '@/content';
import { assetPath } from '@/lib/urls';

import { ContactLinks } from '../ContactLinks/ContactLinks';
import styles from './Hero.module.css';

export function Hero({ content }: { content: Content }) {
  const { hero, ui } = content;
  const photo = (width: number, ext: 'webp' | 'jpg') =>
    `${assetPath(`/images/claudio-carchietti-${width}.${ext}`)} ${width}w`;

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <picture className={styles.photo}>
          <source
            type="image/webp"
            srcSet={[160, 320, 480].map((w) => photo(w, 'webp')).join(', ')}
            sizes="(min-width: 48rem) 176px, 128px"
          />
          {/* Plain <img> (static export): sizes are pre-built by scripts/generate-images.mjs. */}
          <img
            src={assetPath('/images/claudio-carchietti-320.jpg')}
            srcSet={[160, 320, 480].map((w) => photo(w, 'jpg')).join(', ')}
            sizes="(min-width: 48rem) 176px, 128px"
            width={176}
            height={176}
            alt={ui.photoAlt}
            fetchPriority="high"
          />
        </picture>
        <div className={styles.text}>
          <h1 id="hero-title" className={styles.name}>
            {PROFILE.name}
          </h1>
          <p className={styles.title}>{hero.title}</p>
          <p className={styles.tagline}>{hero.tagline}</p>
          <p className={styles.location}>{hero.location}</p>
        </div>
        <p className={styles.profile}>{hero.profile}</p>
        <div className={styles.links}>
          <ContactLinks content={content} variant="buttons" />
        </div>
      </div>
    </section>
  );
}

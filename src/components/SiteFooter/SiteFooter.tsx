import { PROFILE, type Content } from '@/content';

import styles from './SiteFooter.module.css';

const HAS_ANALYTICS = Boolean(process.env.NEXT_PUBLIC_GOATCOUNTER_CODE);

export function SiteFooter({ content }: { content: Content }) {
  const { ui } = content;
  return (
    <footer className={styles.footer}>
      <div className="container">
        <p>
          © {new Date().getFullYear()} {PROFILE.name} · {ui.footer}{' '}
          {HAS_ANALYTICS ? ui.privacyWithAnalytics : ui.privacy}
        </p>
      </div>
    </footer>
  );
}

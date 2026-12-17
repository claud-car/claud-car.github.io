import { PROFILE, type Content } from '@/content';

import styles from './SiteFooter.module.css';

export function SiteFooter({ content }: { content: Content }) {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <p>
          © {new Date().getFullYear()} {PROFILE.name} · {content.ui.footer}
        </p>
      </div>
    </footer>
  );
}

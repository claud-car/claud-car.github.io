import { PROFILE, type Content } from '@/content';

import { ExternalLink } from '../ExternalLink/ExternalLink';
import { Icon } from '../Icon/Icon';
import styles from './ContactLinks.module.css';

interface ContactLinksProps {
  content: Content;
  /** `buttons` for the hero, `list` with visible addresses for the contact section. */
  variant: 'buttons' | 'list';
}

export function ContactLinks({ content, variant }: ContactLinksProps) {
  const { ui } = content;
  const linkedinHandle = PROFILE.linkedin.replace('https://www.', '').replace(/\/$/, '');
  const githubHandle = PROFILE.github.replace('https://', '');

  return (
    <ul role="list" className={variant === 'buttons' ? styles.buttons : styles.list}>
      <li>
        <a href={`mailto:${PROFILE.email}`} className={styles.link}>
          <Icon name="email" />
          <span>{variant === 'buttons' ? content.contact.email : PROFILE.email}</span>
        </a>
      </li>
      <li>
        <ExternalLink href={PROFILE.linkedin} newTabLabel={ui.externalLink} className={styles.link}>
          <Icon name="linkedin" />
          <span>{variant === 'buttons' ? 'LinkedIn' : linkedinHandle}</span>
        </ExternalLink>
      </li>
      <li>
        <ExternalLink href={PROFILE.github} newTabLabel={ui.externalLink} className={styles.link}>
          <Icon name="github" />
          <span>{variant === 'buttons' ? 'GitHub' : githubHandle}</span>
        </ExternalLink>
      </li>
    </ul>
  );
}

import type { Content } from '@/content';

import styles from './Skills.module.css';

export function Skills({ content }: { content: Content }) {
  const { skills } = content;
  return (
    <div className={styles.layout}>
      <dl className={styles.groups}>
        {skills.groups.map((group) => (
          <div key={group.title} className={styles.group}>
            <dt>{group.title}</dt>
            <dd>{group.items}</dd>
          </div>
        ))}
      </dl>
      <div className={styles.side}>
        <h3 className={styles.subheading}>{skills.educationHeading}</h3>
        <ul role="list">
          {skills.education.map((item) => (
            <li key={item.text}>
              <strong>{item.title}</strong>
              <br />
              {item.text}
            </li>
          ))}
        </ul>
        <h3 className={styles.subheading}>{skills.languagesHeading}</h3>
        <p>{skills.languages}</p>
      </div>
    </div>
  );
}

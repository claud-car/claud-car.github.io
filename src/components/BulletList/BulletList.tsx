import type { Bullet } from '@/content';

import styles from './BulletList.module.css';

export function BulletList({ items }: { items: readonly Bullet[] }) {
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.title ?? item.text}>
          {item.title ? <strong>{item.title}:</strong> : null} {item.text}
        </li>
      ))}
    </ul>
  );
}

import Link from 'next/link';
import { ThunderboltFilled } from '@ant-design/icons';
import { UNION_IDENTITY } from '@/constants/navigation.constants';
import { NEWS_TICKER_ITEMS } from '@/data/ticker.data';
import styles from './NewsTicker.module.css';

function TickerGroup({ isDuplicate = false }: { isDuplicate?: boolean }) {
  return (
    <div
      className={isDuplicate ? `${styles.group} ${styles.duplicateGroup}` : styles.group}
      aria-hidden={isDuplicate}
    >
      {NEWS_TICKER_ITEMS.map((item) => (
        <span key={`${isDuplicate ? 'dup' : 'main'}-${item.id}`} className={styles.item}>
          {item.href ? (
            <Link
              href={item.href}
              className={styles.itemLink}
              tabIndex={isDuplicate ? -1 : undefined}
            >
              {item.text}
            </Link>
          ) : (
            <span>{item.text}</span>
          )}
          <span className={styles.dot} aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

export function NewsTicker() {
  return (
    <div className={styles.bar} role="region" aria-label="News Updates">
      <div className={styles.inner}>
        <div className={styles.labelGroup}>
          <ThunderboltFilled className={styles.labelIcon} aria-hidden="true" />
          <span className={styles.labelText}>NEWS UPDATE</span>
        </div>

        <div className={styles.viewport}>
          <div className={styles.track}>
            <TickerGroup />
            <TickerGroup isDuplicate />
          </div>
        </div>

        <Link href={UNION_IDENTITY.contactHref} className={styles.contactBtn}>
          {UNION_IDENTITY.contactLabel}
        </Link>
      </div>
    </div>
  );
}

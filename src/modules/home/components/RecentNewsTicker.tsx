import type { RecentNewsItem } from '@/types/news.types';
import { NewsListItem } from './NewsListItem';
import styles from './RecentNewsSection.module.css';

interface RecentNewsTickerProps {
  items: RecentNewsItem[];
}

export function RecentNewsTicker({ items }: RecentNewsTickerProps) {
  return (
    <div className={styles.leftCol}>
      <div className={styles.sectionHeader}>
        <h2 id="recent-news-heading" className={styles.sectionHeading}>
          Recent News
        </h2>
        <span className={styles.accentBar} aria-hidden="true" />
      </div>

      <div
        className={styles.tickerViewport}
        role="region"
        aria-labelledby="recent-news-heading"
        tabIndex={0}
      >
        <div className={styles.tickerTrack}>
          <div className={styles.tickerGroup}>
            {items.map((item) => (
              <NewsListItem key={`primary-${item.id}`} item={item} />
            ))}
          </div>
          <div
            className={`${styles.tickerGroup} ${styles.tickerDuplicateGroup}`}
            aria-hidden="true"
          >
            {items.map((item) => (
              <NewsListItem key={`dup-${item.id}`} item={item} isDuplicate />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

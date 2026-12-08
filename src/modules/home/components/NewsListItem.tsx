import Link from 'next/link';
import type { RecentNewsItem } from '@/types/news.types';
import styles from './RecentNewsSection.module.css';

interface NewsListItemProps {
  item: RecentNewsItem;
  isDuplicate?: boolean;
}

export function NewsListItem({ item, isDuplicate = false }: NewsListItemProps) {
  return (
    <article className={styles.newsItem}>
      <Link
        href={item.href}
        className={styles.newsHeadlineLink}
        tabIndex={isDuplicate ? -1 : undefined}
      >
        {item.headline}
      </Link>
      <div className={styles.newsMeta}>
        <span>{item.sourceLabel}</span>
        <span className={styles.metaDot} aria-hidden="true" />
        <time>{item.date}</time>
      </div>
    </article>
  );
}

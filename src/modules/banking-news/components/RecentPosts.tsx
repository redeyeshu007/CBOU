import Link from 'next/link';
import { ROUTES } from '@/constants/routes.constants';
import type { BankingNewsArticle } from '@/data/banking-news.data';
import styles from './BankingNewsPage.module.css';

interface RecentPostsProps {
  articles: BankingNewsArticle[];
}

export function RecentPosts({ articles }: RecentPostsProps) {
  const latestFive = articles.slice(0, 5);

  return (
    <div className={styles.sidebarWidget}>
      <div className={styles.sidebarHeader}>
        <h2 className={styles.sidebarHeading}>Recent Posts</h2>
        <span className={styles.sidebarAccent} aria-hidden="true" />
      </div>

      <ul className={styles.sidebarList}>
        {latestFive.map((article) => (
          <li key={article.id} className={styles.sidebarItem}>
            <Link href={`${ROUTES.BANKING_NEWS}/${article.slug}`} className={styles.sidebarLink}>
              {article.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

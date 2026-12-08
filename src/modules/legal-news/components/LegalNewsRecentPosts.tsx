import Link from 'next/link';
import { ROUTES } from '@/constants/routes.constants';
import type { LegalNewsArticle } from '@/data/legal-news.data';
import styles from './LegalNewsPage.module.css';

interface LegalNewsRecentPostsProps {
  articles: LegalNewsArticle[];
}

export function LegalNewsRecentPosts({ articles }: LegalNewsRecentPostsProps) {
  const latest = articles.slice(0, 5);

  return (
    <div className={styles.sidebarWidget}>
      <div className={styles.sidebarHeader}>
        <h2 className={styles.sidebarHeading}>Recent Posts</h2>
        <span className={styles.sidebarAccent} aria-hidden="true" />
      </div>

      <ul className={styles.sidebarList}>
        {latest.map((article) => (
          <li key={article.id} className={styles.sidebarItem}>
            <Link href={`${ROUTES.LEGAL_NEWS}/${article.slug}`} className={styles.sidebarLink}>
              {article.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

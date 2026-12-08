import Link from 'next/link';
import { ROUTES } from '@/constants/routes.constants';
import type { BankFlagIssue } from '@/data/journals.data';
import { LATEST_POSTS_DATA } from '@/data/latest-posts.data';
import styles from './BankFlagPage.module.css';

interface RecentPostsProps {
  issues: BankFlagIssue[];
}

export function RecentPosts({ issues }: RecentPostsProps) {
  const combined = [
    ...issues.slice(0, 3).map((issue) => ({
      id: issue.id,
      title: issue.title,
      href: `${ROUTES.JOURNALS_BANK_FLAG}/${issue.slug}`,
    })),
    ...LATEST_POSTS_DATA.slice(0, 2).map((post) => ({
      id: post.id,
      title: post.title,
      href: post.href,
    })),
  ].slice(0, 5);

  return (
    <div className={styles.sidebarWidget}>
      <div className={styles.sidebarHeader}>
        <h2 className={styles.sidebarHeading}>Recent Posts</h2>
        <span className={styles.sidebarAccent} aria-hidden="true" />
      </div>

      <ul className={styles.sidebarList}>
        {combined.map((item) => (
          <li key={item.id} className={styles.sidebarItem}>
            <Link href={item.href} className={styles.sidebarLink}>
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

import Link from 'next/link';
import { LATEST_POSTS_DATA } from '@/data/latest-posts.data';
import styles from './AboutUnionPage.module.css';

export function RecentPostsSidebar() {
  const sidebarPosts = LATEST_POSTS_DATA.slice(0, 5);

  return (
    <aside className={styles.sidebar} aria-labelledby="sidebar-recent-posts-heading">
      <div className={styles.sidebarHeader}>
        <h2 id="sidebar-recent-posts-heading" className={styles.sidebarHeading}>
          Recent Posts
        </h2>
        <span className={styles.sidebarAccent} aria-hidden="true" />
      </div>

      <ul className={styles.sidebarList}>
        {sidebarPosts.map((post) => (
          <li key={post.id} className={styles.sidebarItem}>
            <Link href={post.href} className={styles.sidebarLink}>
              {post.title}
            </Link>
            <time className={styles.sidebarDate}>{post.date}</time>
          </li>
        ))}
      </ul>
    </aside>
  );
}

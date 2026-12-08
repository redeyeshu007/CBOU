'use client';

import Link from 'next/link';
import { Button, Input } from 'antd';
import { RightOutlined, SearchOutlined } from '@ant-design/icons';
import { ACHIEVEMENTS_ARCHIVES } from '@/data/achievements.data';
import { LATEST_POSTS_DATA } from '@/data/latest-posts.data';
import styles from './AchievementsPage.module.css';

interface RecentPostsSidebarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function RecentPostsSidebar({ searchQuery, onSearchChange }: RecentPostsSidebarProps) {
  const recentPosts = LATEST_POSTS_DATA.slice(0, 5);

  return (
    <aside className={styles.sidebar} aria-label="Achievements Sidebar">
      <div className={styles.sidebarBlock}>
        <div className={styles.sidebarHeader}>
          <h2 className={styles.sidebarHeading}>Search</h2>
          <span className={styles.sidebarAccent} aria-hidden="true" />
        </div>
        <form
          className={styles.searchForm}
          role="search"
          onSubmit={(e) => e.preventDefault()}
        >
          <Input
            allowClear
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search milestones..."
            aria-label="Search achievements and milestones"
          />
          <Button
            type="primary"
            htmlType="submit"
            icon={<SearchOutlined aria-hidden="true" />}
            aria-label="Search"
            style={{ backgroundColor: '#9F131B', borderColor: '#9F131B' }}
          >
            Search
          </Button>
        </form>
      </div>

      <div className={styles.sidebarBlock}>
        <div className={styles.sidebarHeader}>
          <h2 className={styles.sidebarHeading}>Recent Posts</h2>
          <span className={styles.sidebarAccent} aria-hidden="true" />
        </div>
        <ul className={styles.sidebarList}>
          {recentPosts.map((post) => (
            <li key={post.id} className={styles.sidebarItem}>
              <Link href={post.href} className={styles.sidebarLink}>
                {post.title}
              </Link>
              <time className={styles.sidebarDate}>{post.date}</time>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.sidebarBlock}>
        <div className={styles.sidebarHeader}>
          <h2 className={styles.sidebarHeading}>Archives</h2>
          <span className={styles.sidebarAccent} aria-hidden="true" />
        </div>
        <ul className={styles.sidebarList}>
          {ACHIEVEMENTS_ARCHIVES.map((archive) => (
            <li key={archive.id} className={styles.sidebarItem}>
              <Link href={archive.href} className={styles.archiveLink}>
                <span>{archive.label}</span>
                <RightOutlined style={{ fontSize: 11, color: '#9F131B' }} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

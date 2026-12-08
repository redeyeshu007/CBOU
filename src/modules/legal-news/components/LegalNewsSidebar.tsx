import type { LegalNewsArticle } from '@/data/legal-news.data';
import { LegalNewsSearch } from './LegalNewsSearch';
import { LegalNewsRecentPosts } from './LegalNewsRecentPosts';
import { LegalNewsArchives } from './LegalNewsArchives';
import styles from './LegalNewsPage.module.css';

interface LegalNewsSidebarProps {
  articles: LegalNewsArticle[];
  searchQuery: string;
  selectedMonth: string | null;
  onSearchChange: (value: string) => void;
  onSelectMonth: (month: string | null) => void;
}

export function LegalNewsSidebar({
  articles,
  searchQuery,
  selectedMonth,
  onSearchChange,
  onSelectMonth,
}: LegalNewsSidebarProps) {
  return (
    <aside className={styles.sidebar} aria-label="Legal News Sidebar">
      <LegalNewsSearch value={searchQuery} onChange={onSearchChange} />
      <LegalNewsRecentPosts articles={articles} />
      <LegalNewsArchives
        articles={articles}
        selectedMonth={selectedMonth}
        onSelectMonth={onSelectMonth}
      />
    </aside>
  );
}

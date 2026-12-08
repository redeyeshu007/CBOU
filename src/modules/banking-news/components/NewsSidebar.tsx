import type { BankingNewsArticle } from '@/data/banking-news.data';
import { NewsSearch } from './NewsSearch';
import { RecentPosts } from './RecentPosts';
import { NewsArchives } from './NewsArchives';
import styles from './BankingNewsPage.module.css';

interface NewsSidebarProps {
  articles: BankingNewsArticle[];
  searchQuery: string;
  selectedMonth: string | null;
  onSearchChange: (value: string) => void;
  onSelectMonth: (month: string | null) => void;
}

export function NewsSidebar({
  articles,
  searchQuery,
  selectedMonth,
  onSearchChange,
  onSelectMonth,
}: NewsSidebarProps) {
  return (
    <aside className={styles.sidebar} aria-label="Banking News Sidebar">
      <NewsSearch value={searchQuery} onChange={onSearchChange} />
      <RecentPosts articles={articles} />
      <NewsArchives
        articles={articles}
        selectedMonth={selectedMonth}
        onSelectMonth={onSelectMonth}
      />
    </aside>
  );
}

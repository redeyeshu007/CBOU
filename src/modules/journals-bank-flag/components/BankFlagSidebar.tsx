import type { BankFlagIssue } from '@/data/journals.data';
import { BankFlagSearch } from './BankFlagSearch';
import { RecentPosts } from './RecentPosts';
import { Archives } from './Archives';
import styles from './BankFlagPage.module.css';

interface BankFlagSidebarProps {
  issues: BankFlagIssue[];
  searchQuery: string;
  selectedMonth: string | null;
  onSearchChange: (value: string) => void;
  onSelectMonth: (month: string | null) => void;
}

export function BankFlagSidebar({
  issues,
  searchQuery,
  selectedMonth,
  onSearchChange,
  onSelectMonth,
}: BankFlagSidebarProps) {
  return (
    <aside className={styles.sidebar} aria-label="Bank Flag Sidebar">
      <BankFlagSearch value={searchQuery} onChange={onSearchChange} />
      <RecentPosts issues={issues} />
      <Archives issues={issues} selectedMonth={selectedMonth} onSelectMonth={onSelectMonth} />
    </aside>
  );
}

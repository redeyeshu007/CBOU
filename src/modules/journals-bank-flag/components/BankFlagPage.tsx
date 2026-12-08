'use client';

import { useMemo, useState } from 'react';
import { Button } from 'antd';
import { BANK_FLAG_DATA, type BankFlagIssue } from '@/data/journals.data';
import { BankFlagHeader } from './BankFlagHeader';
import { BankFlagList } from './BankFlagList';
import { BankFlagSidebar } from './BankFlagSidebar';
import { BankFlagPagination } from './BankFlagPagination';
import styles from './BankFlagPage.module.css';

const PAGE_SIZE = 5;

interface BankFlagPageProps {
  issues?: BankFlagIssue[];
}

export function BankFlagPage({ issues = BANK_FLAG_DATA }: BankFlagPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredIssues = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return issues.filter((issue) => {
      if (selectedMonth && issue.archiveMonth !== selectedMonth) {
        return false;
      }

      if (q) {
        return (
          issue.title.toLowerCase().includes(q) ||
          issue.organisation.toLowerCase().includes(q) ||
          issue.publicationDate.toLowerCase().includes(q) ||
          (issue.fileName?.toLowerCase().includes(q) ?? false)
        );
      }

      return true;
    });
  }, [issues, searchQuery, selectedMonth]);

  const paginatedIssues = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredIssues.slice(start, start + PAGE_SIZE);
  }, [filteredIssues, currentPage]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleSelectMonth = (month: string | null) => {
    setSelectedMonth(month);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedMonth(null);
    setCurrentPage(1);
  };

  return (
    <main className={styles.pageWrapper}>
      <div className={styles.container}>
        <BankFlagHeader />

        <div className={styles.twoColLayout}>
          <div className={styles.mainColumn}>
            {selectedMonth ? (
              <div className={styles.activeFilterNotice}>
                <span>
                  Showing archive: <strong>{selectedMonth}</strong>
                </span>
                <Button
                  type="link"
                  size="small"
                  onClick={() => handleSelectMonth(null)}
                  style={{ color: '#9F131B', paddingInline: 4 }}
                >
                  Clear Archive Filter
                </Button>
              </div>
            ) : null}

            <BankFlagList issues={paginatedIssues} onResetFilters={handleResetFilters} />

            <BankFlagPagination
              currentPage={currentPage}
              pageSize={PAGE_SIZE}
              total={filteredIssues.length}
              onChange={setCurrentPage}
            />
          </div>

          <BankFlagSidebar
            issues={issues}
            searchQuery={searchQuery}
            selectedMonth={selectedMonth}
            onSearchChange={handleSearchChange}
            onSelectMonth={handleSelectMonth}
          />
        </div>
      </div>
    </main>
  );
}

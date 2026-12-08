'use client';

import { Button, Empty } from 'antd';
import type { BankFlagIssue } from '@/data/journals.data';
import { BankFlagArticle } from './BankFlagArticle';
import styles from './BankFlagPage.module.css';

interface BankFlagListProps {
  issues: BankFlagIssue[];
  onResetFilters: () => void;
}

export function BankFlagList({ issues, onResetFilters }: BankFlagListProps) {
  if (issues.length === 0) {
    return (
      <div className={styles.emptyWrap}>
        <Empty
          description="No Bank Flag publications matched your search or archive filter."
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        >
          <Button
            type="default"
            onClick={onResetFilters}
            style={{ borderColor: '#9F131B', color: '#9F131B' }}
          >
            Reset Filters
          </Button>
        </Empty>
      </div>
    );
  }

  return (
    <ul className={styles.issueList} aria-label="CBOU Bank Flag Publications">
      {issues.map((issue) => (
        <BankFlagArticle key={issue.id} issue={issue} />
      ))}
    </ul>
  );
}

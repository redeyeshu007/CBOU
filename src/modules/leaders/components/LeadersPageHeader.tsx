'use client';

import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { LEADERS_PAGE_HEADER } from '@/data/leaders.data';
import styles from './LeadersPage.module.css';

interface LeadersPageHeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function LeadersPageHeader({ searchQuery, onSearchChange }: LeadersPageHeaderProps) {
  return (
    <header className={styles.pageHeader}>
      <div className={styles.headerTextGroup}>
        <h1 className={styles.pageTitle}>{LEADERS_PAGE_HEADER.title}</h1>
        <p className={styles.pageDescription}>{LEADERS_PAGE_HEADER.description}</p>
      </div>

      <div className={styles.searchWrap}>
        <Input
          allowClear
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          prefix={<SearchOutlined style={{ color: '#777777' }} aria-hidden="true" />}
          placeholder="Search leaders by name..."
          aria-label="Search leaders by name"
        />
      </div>

      <span className={styles.accentBar} aria-hidden="true" />
    </header>
  );
}

'use client';

import { Button, Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import styles from './BankFlagPage.module.css';

interface BankFlagSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function BankFlagSearch({ value, onChange }: BankFlagSearchProps) {
  return (
    <div className={styles.sidebarWidget}>
      <div className={styles.sidebarHeader}>
        <h2 className={styles.sidebarHeading}>Search</h2>
        <span className={styles.sidebarAccent} aria-hidden="true" />
      </div>

      <form className={styles.searchForm} role="search" onSubmit={(e) => e.preventDefault()}>
        <Input
          allowClear
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search Bank Flag..."
          aria-label="Search Bank Flag publications"
        />
        <Button
          type="primary"
          htmlType="submit"
          icon={<SearchOutlined aria-hidden="true" />}
          style={{ backgroundColor: '#9F131B', borderColor: '#9F131B' }}
        >
          Search
        </Button>
      </form>
    </div>
  );
}

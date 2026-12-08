'use client';

import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import styles from './ImportantCircularsSection.module.css';

interface CircularSearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function CircularSearchBar({ value, onChange }: CircularSearchBarProps) {
  return (
    <div className={styles.searchWrapper}>
      <Input
        allowClear
        value={value}
        onChange={(e) => onChange(e.target.value)}
        prefix={<SearchOutlined style={{ color: '#777777' }} aria-hidden="true" />}
        placeholder="Search by title, circular no., or keyword..."
        aria-label="Search circulars by title, circular number, or keyword"
        size="middle"
      />
    </div>
  );
}

'use client';

import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import styles from './OfficeBearersPage.module.css';

interface OfficeBearerSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function OfficeBearerSearch({ value, onChange }: OfficeBearerSearchProps) {
  return (
    <div className={styles.searchWrap}>
      <Input
        allowClear
        value={value}
        onChange={(e) => onChange(e.target.value)}
        prefix={<SearchOutlined style={{ color: '#777777' }} aria-hidden="true" />}
        placeholder="Search by name or designation..."
        aria-label="Search office bearers by name or designation"
      />
    </div>
  );
}

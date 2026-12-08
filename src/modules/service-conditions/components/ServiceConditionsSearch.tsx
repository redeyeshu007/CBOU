'use client';

import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import {
  SERVICE_CONDITION_CATEGORIES,
  type ServiceConditionCategory,
} from '@/data/service-conditions.data';
import styles from './ServiceConditionsPage.module.css';

interface ServiceConditionsSearchProps {
  searchQuery: string;
  activeCategory: 'All' | ServiceConditionCategory;
  onSearchChange: (value: string) => void;
  onCategoryChange: (category: 'All' | ServiceConditionCategory) => void;
}

export function ServiceConditionsSearch({
  searchQuery,
  activeCategory,
  onSearchChange,
  onCategoryChange,
}: ServiceConditionsSearchProps) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.searchWrap}>
        <Input
          allowClear
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          prefix={<SearchOutlined style={{ color: '#777777' }} aria-hidden="true" />}
          placeholder="Search title, circular no., or date..."
          aria-label="Search service conditions articles"
        />
      </div>

      <div className={styles.filterGroup} role="group" aria-label="Filter by category">
        {SERVICE_CONDITION_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              className={
                isActive ? `${styles.filterBtn} ${styles.filterBtnActive}` : styles.filterBtn
              }
              aria-pressed={isActive}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
}

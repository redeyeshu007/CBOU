'use client';

import { OFFICE_BEARERS_FILTER_TABS } from '@/data/office-bearers.data';
import type { OfficeBearerCategory } from '@/types/member.types';
import styles from './OfficeBearersPage.module.css';

interface OfficeBearerFiltersProps {
  activeCategory: 'All' | OfficeBearerCategory;
  onChange: (category: 'All' | OfficeBearerCategory) => void;
}

export function OfficeBearerFilters({ activeCategory, onChange }: OfficeBearerFiltersProps) {
  return (
    <div className={styles.filterGroup} role="group" aria-label="Filter by designation category">
      {OFFICE_BEARERS_FILTER_TABS.map((tab) => {
        const isActive = activeCategory === tab;
        return (
          <button
            key={tab}
            type="button"
            className={isActive ? `${styles.filterBtn} ${styles.filterBtnActive}` : styles.filterBtn}
            aria-pressed={isActive}
            onClick={() => onChange(tab)}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}

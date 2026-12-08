'use client';

import type { CircularFilterTab } from '@/types/document.types';
import styles from './ImportantCircularsSection.module.css';

const FILTER_TABS: CircularFilterTab[] = [
  'All Circulars',
  'Important',
  'Recent',
  'Employee Welfare',
  'Service Conditions',
  'Administrative Notices',
];

interface CircularFilterBarProps {
  activeFilter: CircularFilterTab;
  onFilterChange: (filter: CircularFilterTab) => void;
}

export function CircularFilterBar({ activeFilter, onFilterChange }: CircularFilterBarProps) {
  return (
    <div className={styles.filterTabs} role="group" aria-label="Filter circulars by category">
      {FILTER_TABS.map((tab) => {
        const isActive = activeFilter === tab;
        return (
          <button
            key={tab}
            type="button"
            className={
              isActive ? `${styles.filterTabBtn} ${styles.filterTabBtnActive}` : styles.filterTabBtn
            }
            aria-pressed={isActive}
            onClick={() => onFilterChange(tab)}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}

'use client';

import { useMemo } from 'react';
import type { LegalNewsArticle } from '@/data/legal-news.data';
import styles from './LegalNewsPage.module.css';

interface LegalNewsArchivesProps {
  articles: LegalNewsArticle[];
  selectedMonth: string | null;
  onSelectMonth: (month: string | null) => void;
}

export function LegalNewsArchives({
  articles,
  selectedMonth,
  onSelectMonth,
}: LegalNewsArchivesProps) {
  const archiveGroups = useMemo(() => {
    const map = new Map<string, { month: string; order: number; count: number }>();

    for (const article of articles) {
      const existing = map.get(article.archiveMonth);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(article.archiveMonth, {
          month: article.archiveMonth,
          order: article.archiveOrder,
          count: 1,
        });
      }
    }

    return Array.from(map.values()).sort((a, b) => b.order - a.order);
  }, [articles]);

  return (
    <div className={styles.sidebarWidget}>
      <div className={styles.sidebarHeader}>
        <h2 className={styles.sidebarHeading}>Archives</h2>
        <span className={styles.sidebarAccent} aria-hidden="true" />
      </div>

      <ul className={styles.sidebarList}>
        {archiveGroups.map((group) => {
          const isSelected = selectedMonth === group.month;
          return (
            <li key={group.month} className={styles.sidebarItem}>
              <button
                type="button"
                className={
                  isSelected
                    ? `${styles.archiveButton} ${styles.archiveButtonActive}`
                    : styles.archiveButton
                }
                aria-pressed={isSelected}
                onClick={() => onSelectMonth(isSelected ? null : group.month)}
              >
                <span>{group.month}</span>
                <span className={styles.archiveCount}>({group.count})</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

'use client';

import { useMemo, useState } from 'react';
import { Button } from 'antd';
import { LEGAL_NEWS_DATA, type LegalNewsArticle } from '@/data/legal-news.data';
import { LegalNewsHeader } from './LegalNewsHeader';
import { LegalNewsList } from './LegalNewsList';
import { LegalNewsSidebar } from './LegalNewsSidebar';
import { LegalNewsPagination } from './LegalNewsPagination';
import styles from './LegalNewsPage.module.css';

const PAGE_SIZE = 5;

interface LegalNewsPageProps {
  articles?: LegalNewsArticle[];
}

export function LegalNewsPage({ articles = LEGAL_NEWS_DATA }: LegalNewsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return articles.filter((article) => {
      if (selectedMonth && article.archiveMonth !== selectedMonth) {
        return false;
      }

      if (q) {
        return (
          article.title.toLowerCase().includes(q) ||
          article.author.toLowerCase().includes(q) ||
          article.publicationDate.toLowerCase().includes(q)
        );
      }

      return true;
    });
  }, [articles, searchQuery, selectedMonth]);

  const paginatedArticles = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredArticles.slice(start, start + PAGE_SIZE);
  }, [filteredArticles, currentPage]);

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
        <LegalNewsHeader />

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

            <LegalNewsList articles={paginatedArticles} onResetFilters={handleResetFilters} />

            <LegalNewsPagination
              currentPage={currentPage}
              pageSize={PAGE_SIZE}
              total={filteredArticles.length}
              onChange={setCurrentPage}
            />
          </div>

          <LegalNewsSidebar
            articles={articles}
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

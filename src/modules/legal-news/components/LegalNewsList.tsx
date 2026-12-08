'use client';

import { Button, Empty } from 'antd';
import type { LegalNewsArticle } from '@/data/legal-news.data';
import { LegalNewsItem } from './LegalNewsItem';
import styles from './LegalNewsPage.module.css';

interface LegalNewsListProps {
  articles: LegalNewsArticle[];
  onResetFilters: () => void;
}

export function LegalNewsList({ articles, onResetFilters }: LegalNewsListProps) {
  if (articles.length === 0) {
    return (
      <div className={styles.emptyWrap}>
        <Empty
          description="No legal news articles matched your search or archive filter."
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
    <ul className={styles.articleList} aria-label="Legal News Articles">
      {articles.map((article) => (
        <LegalNewsItem key={article.id} article={article} />
      ))}
    </ul>
  );
}

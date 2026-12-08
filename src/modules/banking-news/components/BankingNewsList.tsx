'use client';

import { Button, Empty } from 'antd';
import type { BankingNewsArticle } from '@/data/banking-news.data';
import { BankingNewsItem } from './BankingNewsItem';
import styles from './BankingNewsPage.module.css';

interface BankingNewsListProps {
  articles: BankingNewsArticle[];
  onResetFilters: () => void;
}

export function BankingNewsList({ articles, onResetFilters }: BankingNewsListProps) {
  if (articles.length === 0) {
    return (
      <div className={styles.emptyWrap}>
        <Empty
          description="No banking news articles matched your search or archive filter."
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
    <ul className={styles.newsList} aria-label="Banking News Articles">
      {articles.map((article) => (
        <BankingNewsItem key={article.id} article={article} />
      ))}
    </ul>
  );
}

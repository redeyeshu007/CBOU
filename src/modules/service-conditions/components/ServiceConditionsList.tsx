'use client';

import { Button, Empty } from 'antd';
import type { ServiceConditionArticle } from '@/data/service-conditions.data';
import { ServiceConditionItem } from './ServiceConditionItem';
import styles from './ServiceConditionsPage.module.css';

interface ServiceConditionsListProps {
  articles: ServiceConditionArticle[];
  onSelectArticle: (article: ServiceConditionArticle) => void;
  onResetFilters: () => void;
}

export function ServiceConditionsList({
  articles,
  onSelectArticle,
  onResetFilters,
}: ServiceConditionsListProps) {
  if (articles.length === 0) {
    return (
      <div className={styles.emptyWrap}>
        <Empty
          description="No service condition articles matched your search or category filter."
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
    <ul className={styles.articleList} aria-label="Service Conditions Articles">
      {articles.map((article) => (
        <ServiceConditionItem
          key={article.id}
          article={article}
          onSelectArticle={onSelectArticle}
        />
      ))}
    </ul>
  );
}

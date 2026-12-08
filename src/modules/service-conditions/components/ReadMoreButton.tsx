'use client';

import { ArrowRightOutlined } from '@ant-design/icons';
import type { ServiceConditionArticle } from '@/data/service-conditions.data';
import styles from './ServiceConditionsPage.module.css';

interface ReadMoreButtonProps {
  article: ServiceConditionArticle;
  onSelect: (article: ServiceConditionArticle) => void;
}

export function ReadMoreButton({ article, onSelect }: ReadMoreButtonProps) {
  return (
    <button
      type="button"
      className={styles.readMoreBtn}
      onClick={() => onSelect(article)}
      aria-label={`Read more about ${article.title}`}
    >
      <span>Read More</span>
      <ArrowRightOutlined style={{ fontSize: 12 }} aria-hidden="true" />
    </button>
  );
}

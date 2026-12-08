import { CalendarOutlined } from '@ant-design/icons';
import type { ServiceConditionArticle } from '@/data/service-conditions.data';
import styles from './ServiceConditionsPage.module.css';

interface ArticleMetadataProps {
  article: ServiceConditionArticle;
}

export function ArticleMetadata({ article }: ArticleMetadataProps) {
  return (
    <div className={styles.metaRow}>
      <span className={styles.metaOrg}>{article.organisation}</span>
      <span className={styles.metaSeparator} aria-hidden="true">
        |
      </span>
      <span className={styles.metaDateGroup}>
        <CalendarOutlined aria-hidden="true" />
        <time>{article.publicationDate}</time>
      </span>
      <span className={styles.metaCategoryTag}>{article.category}</span>
    </div>
  );
}

import type { ServiceConditionArticle } from '@/data/service-conditions.data';
import { DocumentPreview } from './DocumentPreview';
import { ArticleMetadata } from './ArticleMetadata';
import { ArticleExcerpt } from './ArticleExcerpt';
import { ReadMoreButton } from './ReadMoreButton';
import styles from './ServiceConditionsPage.module.css';

interface ServiceConditionItemProps {
  article: ServiceConditionArticle;
  onSelectArticle: (article: ServiceConditionArticle) => void;
}

export function ServiceConditionItem({
  article,
  onSelectArticle,
}: ServiceConditionItemProps) {
  return (
    <li className={styles.articleRow}>
      <DocumentPreview article={article} />

      <div className={styles.infoColumn}>
        <h2 className={styles.articleTitle}>{article.title}</h2>
        <ArticleMetadata article={article} />
        <ArticleExcerpt excerpt={article.excerpt} />
        <ReadMoreButton article={article} onSelect={onSelectArticle} />
      </div>
    </li>
  );
}

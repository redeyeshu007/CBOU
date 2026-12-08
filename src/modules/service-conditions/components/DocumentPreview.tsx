import Image from 'next/image';
import { FilePdfOutlined } from '@ant-design/icons';
import type { ServiceConditionArticle } from '@/data/service-conditions.data';
import styles from './ServiceConditionsPage.module.css';

interface DocumentPreviewProps {
  article: ServiceConditionArticle;
}

export function DocumentPreview({ article }: DocumentPreviewProps) {
  return (
    <div className={styles.previewBox}>
      {article.previewAvailable && article.previewSrc ? (
        <Image
          src={article.previewSrc}
          alt={article.previewAlt}
          fill
          sizes="(max-width: 991px) 100vw, 38vw"
          className={styles.previewImage}
        />
      ) : (
        <div className={styles.previewPlaceholder}>
          <FilePdfOutlined className={styles.previewIcon} aria-hidden="true" />
          {article.circularNumber ? (
            <span className={styles.previewNumber}>{article.circularNumber}</span>
          ) : null}
          <span className={styles.previewCaption}>
            Official document preview pending PDF upload
          </span>
        </div>
      )}

      <span className={styles.previewCategoryLabel}>{article.previewLabel}</span>
    </div>
  );
}

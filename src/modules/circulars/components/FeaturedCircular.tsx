'use client';

import { FilePdfOutlined } from '@ant-design/icons';
import type { CircularDocument } from '@/types/document.types';
import { CircularDocumentActions } from './CircularDocumentActions';
import styles from './ImportantCircularsSection.module.css';

interface FeaturedCircularProps {
  circular: CircularDocument;
  onViewPdf: (doc: CircularDocument) => void;
  onDownloadPdf: (doc: CircularDocument) => void;
}

export function FeaturedCircular({
  circular,
  onViewPdf,
  onDownloadPdf,
}: FeaturedCircularProps) {
  return (
    <article className={styles.featuredPanel} aria-label="Featured Important Circular">
      <div className={styles.featuredMain}>
        <div className={styles.featuredIconBox} aria-hidden="true">
          <FilePdfOutlined />
        </div>

        <div className={styles.featuredInfo}>
          <div className={styles.featuredMetaRow}>
            <span className={styles.importantPill}>IMPORTANT CIRCULAR</span>
            <span className={styles.circularNumber}>{circular.circularNumber}</span>
            <span className={styles.metaSeparator} aria-hidden="true" />
            <span className={styles.metaText}>{circular.category}</span>
            <span className={styles.metaSeparator} aria-hidden="true" />
            <time className={styles.metaText}>{circular.publicationDate}</time>
          </div>

          <h3 className={styles.featuredTitle}>{circular.title}</h3>
          <p className={styles.featuredDescription}>{circular.description}</p>
        </div>
      </div>

      <CircularDocumentActions
        document={circular}
        onViewPdf={onViewPdf}
        onDownloadPdf={onDownloadPdf}
        variant="featured"
      />
    </article>
  );
}

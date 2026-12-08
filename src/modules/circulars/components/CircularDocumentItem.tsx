'use client';

import { FilePdfOutlined } from '@ant-design/icons';
import type { CircularDocument } from '@/types/document.types';
import { CircularDocumentActions } from './CircularDocumentActions';
import styles from './ImportantCircularsSection.module.css';

interface CircularDocumentItemProps {
  circular: CircularDocument;
  onViewPdf: (doc: CircularDocument) => void;
  onDownloadPdf: (doc: CircularDocument) => void;
}

export function CircularDocumentItem({
  circular,
  onViewPdf,
  onDownloadPdf,
}: CircularDocumentItemProps) {
  return (
    <li className={styles.featuredPanel}>
      <div className={styles.featuredMain}>
        <div className={styles.featuredIconBox} aria-hidden="true">
          <FilePdfOutlined />
        </div>

        <div className={styles.featuredInfo}>
          <div className={styles.featuredMetaRow}>
            {circular.isFeatured ? (
              <span className={styles.importantPill}>IMPORTANT CIRCULAR</span>
            ) : circular.isImportant ? (
              <span className={styles.importantPill}>IMPORTANT</span>
            ) : null}
            {circular.isNew ? <span className={styles.badgeNew}>NEW</span> : null}
            <span className={styles.circularNumber}>{circular.circularNumber}</span>
            <span className={styles.metaSeparator} aria-hidden="true" />
            <span className={styles.metaText}>{circular.category}</span>
            <span className={styles.metaSeparator} aria-hidden="true" />
            <time className={styles.metaText}>{circular.publicationDate}</time>
          </div>

          <h3 className={styles.featuredTitle}>{circular.title}</h3>
          {circular.description ? (
            <p className={styles.featuredDescription}>{circular.description}</p>
          ) : null}
        </div>
      </div>

      <CircularDocumentActions
        document={circular}
        onViewPdf={onViewPdf}
        onDownloadPdf={onDownloadPdf}
        variant="featured"
      />
    </li>
  );
}

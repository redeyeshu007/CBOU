'use client';

import { Button, Empty } from 'antd';
import type { CircularDocument } from '@/types/document.types';
import { CircularDocumentItem } from './CircularDocumentItem';
import styles from './ImportantCircularsSection.module.css';

interface CircularDocumentListProps {
  circulars: CircularDocument[];
  onViewPdf: (doc: CircularDocument) => void;
  onDownloadPdf: (doc: CircularDocument) => void;
  onClearFilters: () => void;
}

export function CircularDocumentList({
  circulars,
  onViewPdf,
  onDownloadPdf,
  onClearFilters,
}: CircularDocumentListProps) {
  if (circulars.length === 0) {
    return (
      <div className={styles.emptyStateWrapper}>
        <Empty
          description="No circulars match the selected search or filter criteria."
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        >
          <Button type="default" onClick={onClearFilters} style={{ borderColor: '#9F131B', color: '#9F131B' }}>
            Clear All Filters
          </Button>
        </Empty>
      </div>
    );
  }

  return (
    <ul className={styles.documentList} aria-label="Recent Circulars and Official Notices">
      {circulars.map((circular) => (
        <CircularDocumentItem
          key={circular.id}
          circular={circular}
          onViewPdf={onViewPdf}
          onDownloadPdf={onDownloadPdf}
        />
      ))}
    </ul>
  );
}

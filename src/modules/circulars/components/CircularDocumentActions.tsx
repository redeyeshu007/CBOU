'use client';

import { Button } from 'antd';
import { DownloadOutlined, EyeOutlined } from '@ant-design/icons';
import type { CircularDocument } from '@/types/document.types';
import styles from './ImportantCircularsSection.module.css';

interface CircularDocumentActionsProps {
  document: CircularDocument;
  onViewPdf: (doc: CircularDocument) => void;
  onDownloadPdf: (doc: CircularDocument) => void;
  variant?: 'featured' | 'row';
}

export function CircularDocumentActions({
  document,
  onViewPdf,
  onDownloadPdf,
  variant = 'row',
}: CircularDocumentActionsProps) {
  const isFeatured = variant === 'featured';

  return (
    <div className={styles.actionsGroup}>
      <Button
        type={isFeatured ? 'primary' : 'default'}
        icon={<EyeOutlined aria-hidden="true" />}
        onClick={() => onViewPdf(document)}
        aria-label={`View PDF for ${document.title}`}
        style={
          isFeatured
            ? { backgroundColor: '#9F131B', borderColor: '#9F131B' }
            : { borderColor: '#9F131B', color: '#9F131B' }
        }
      >
        View PDF
      </Button>

      <Button
        type="default"
        icon={<DownloadOutlined aria-hidden="true" />}
        onClick={() => onDownloadPdf(document)}
        aria-label={
          document.isPdfAvailable
            ? `Download ${document.fileName}`
            : `PDF download placeholder for ${document.title}`
        }
      >
        Download
      </Button>
    </div>
  );
}

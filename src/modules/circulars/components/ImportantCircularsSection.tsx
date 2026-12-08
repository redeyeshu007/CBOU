'use client';

import Link from 'next/link';
import { useState } from 'react';
import { App } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';
import { ROUTES } from '@/constants/routes.constants';
import { CIRCULARS_DATA } from '@/data/circulars.data';
import type { CircularDocument } from '@/types/document.types';
import { CircularDocumentList } from './CircularDocumentList';
import { PDFPreviewModal } from './PDFPreviewModal';
import styles from './ImportantCircularsSection.module.css';

interface ImportantCircularsSectionProps {
  circulars?: CircularDocument[];
}

export function ImportantCircularsSection({
  circulars = CIRCULARS_DATA,
}: ImportantCircularsSectionProps) {
  const { message } = App.useApp();
  const [previewDoc, setPreviewDoc] = useState<CircularDocument | null>(null);

  const handleDownloadPdf = (doc: CircularDocument) => {
    if (!doc.isPdfAvailable) {
      message.info(
        `Sample placeholder only: "${doc.fileName}" has not been uploaded yet.`,
      );
      setPreviewDoc(doc);
      return;
    }

    const link = window.document.createElement('a');
    link.href = doc.pdfPath;
    link.download = doc.fileName;
    window.document.body.appendChild(link);
    link.click();
    window.document.body.removeChild(link);
  };

  return (
    <section
      className={styles.section}
      aria-labelledby="important-circulars-heading"
    >
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div className={styles.headerTextGroup}>
            <h2 id="important-circulars-heading" className={styles.sectionHeading}>
              Important Circulars &amp; Official Notices
            </h2>
            <p className={styles.sectionDescription}>
              Stay informed with the latest official circulars, important announcements and
              employee-related notices from the union.
            </p>
          </div>

          <Link href={ROUTES.CIRCULARS} className={styles.viewAllLink}>
            <span>View All Circulars</span>
            <ArrowRightOutlined aria-hidden="true" />
          </Link>

          <span className={styles.accentBar} aria-hidden="true" />
        </div>

        <CircularDocumentList
          circulars={circulars}
          onViewPdf={setPreviewDoc}
          onDownloadPdf={handleDownloadPdf}
          onClearFilters={() => {}}
        />

        <PDFPreviewModal
          document={previewDoc}
          onClose={() => setPreviewDoc(null)}
          onDownloadPdf={handleDownloadPdf}
        />
      </div>
    </section>
  );
}

'use client';

import { Button, Modal } from 'antd';
import { DownloadOutlined, FilePdfOutlined } from '@ant-design/icons';
import type { CircularDocument } from '@/types/document.types';
import styles from './ImportantCircularsSection.module.css';

interface PDFPreviewModalProps {
  document: CircularDocument | null;
  onClose: () => void;
  onDownloadPdf: (doc: CircularDocument) => void;
}

export function PDFPreviewModal({ document, onClose, onDownloadPdf }: PDFPreviewModalProps) {
  return (
    <Modal
      open={Boolean(document)}
      onCancel={onClose}
      title={document ? document.title : 'Circular Document Preview'}
      width={780}
      footer={
        document
          ? [
              <Button key="close" onClick={onClose}>
                Close
              </Button>,
              <Button
                key="download"
                type="primary"
                icon={<DownloadOutlined aria-hidden="true" />}
                disabled={!document.isPdfAvailable}
                onClick={() => onDownloadPdf(document)}
                style={
                  document.isPdfAvailable
                    ? { backgroundColor: '#9F131B', borderColor: '#9F131B' }
                    : undefined
                }
              >
                {document.isPdfAvailable ? 'Download PDF' : 'PDF Pending Upload'}
              </Button>,
            ]
          : null
      }
    >
      {document ? (
        <div>
          <div className={styles.modalMeta}>
            <span className={styles.circularNumber}>{document.circularNumber}</span>
            <span className={styles.badgeCategory}>{document.category}</span>
            <time className={styles.metaText}>{document.publicationDate}</time>
          </div>

          <p className={styles.modalDescription}>{document.description}</p>

          {document.isPdfAvailable ? (
            <iframe
              src={document.pdfPath}
              title={`PDF preview for ${document.title}`}
              className={styles.pdfFrame}
            />
          ) : (
            <div className={styles.placeholderPreviewBox}>
              <FilePdfOutlined style={{ fontSize: 32, color: '#9F131B', marginBottom: 10 }} />
              <p className={styles.placeholderPreviewTitle}>
                Sample Placeholder Document
              </p>
              <p className={styles.placeholderPreviewText}>
                This record is a sample placeholder. Once the official circular PDF (
                <code>{document.fileName}</code>) is placed in{' '}
                <code>public/documents/circulars/</code> and marked available, the document preview
                and direct download will appear here automatically.
              </p>
            </div>
          )}
        </div>
      ) : null}
    </Modal>
  );
}

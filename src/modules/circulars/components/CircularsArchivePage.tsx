'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { App, Button, Select } from 'antd';
import { CIRCULARS_DATA } from '@/data/circulars.data';
import type { CircularDocument, CircularFilterTab } from '@/types/document.types';
import { CircularSearchBar } from './CircularSearchBar';
import { CircularFilterBar } from './CircularFilterBar';
import { CircularDocumentList } from './CircularDocumentList';
import { PDFPreviewModal } from './PDFPreviewModal';
import styles from './CircularsArchivePage.module.css';
import sharedStyles from './ImportantCircularsSection.module.css';

interface CircularsArchivePageProps {
  circulars?: CircularDocument[];
}

export function CircularsArchivePage({ circulars = CIRCULARS_DATA }: CircularsArchivePageProps) {
  const { message } = App.useApp();
  const searchParams = useSearchParams();
  const initialQuery = searchParams?.get('q') ?? '';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [activeFilter, setActiveFilter] = useState<CircularFilterTab>('All Circulars');
  const [selectedYear, setSelectedYear] = useState<string>('ALL');
  const [previewDoc, setPreviewDoc] = useState<CircularDocument | null>(null);

  const availableYears = useMemo(
    () => Array.from(new Set(circulars.map((item) => item.year))).sort((a, b) => b.localeCompare(a)),
    [circulars],
  );

  const yearOptions = useMemo(
    () => [
      { label: 'All Years', value: 'ALL' },
      ...availableYears.map((year) => ({ label: year, value: year })),
    ],
    [availableYears],
  );

  const filteredCirculars = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return circulars.filter((item) => {
      if (selectedYear !== 'ALL' && item.year !== selectedYear) {
        return false;
      }

      if (activeFilter === 'Important' && !item.isImportant) {
        return false;
      }
      if (activeFilter === 'Recent' && !item.isNew) {
        return false;
      }
      if (
        activeFilter !== 'All Circulars' &&
        activeFilter !== 'Important' &&
        activeFilter !== 'Recent' &&
        item.category !== activeFilter
      ) {
        return false;
      }

      if (query) {
        return (
          item.title.toLowerCase().includes(query) ||
          item.circularNumber.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query)
        );
      }

      return true;
    });
  }, [circulars, searchQuery, activeFilter, selectedYear]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 || activeFilter !== 'All Circulars' || selectedYear !== 'ALL';

  const handleClearFilters = () => {
    setSearchQuery('');
    setActiveFilter('All Circulars');
    setSelectedYear('ALL');
  };

  const handleDownloadPdf = (doc: CircularDocument) => {
    if (!doc.isPdfAvailable) {
      message.info(`Sample placeholder only: "${doc.fileName}" has not been uploaded yet.`);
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
    <main className={styles.pageWrapper}>
      <div className={styles.container}>
        <header className={styles.pageHeader}>
          <div className={styles.headerTextGroup}>
            <span className={styles.eyebrow}>OFFICIAL ARCHIVE</span>
            <h1 className={styles.pageTitle}>Circulars &amp; Official Notices</h1>
            <p className={styles.pageDescription}>
              Browse, search, and review union circulars, welfare announcements, and service
              condition communications.
            </p>
          </div>

          <div className={styles.countBadge}>
            <span className={styles.countValue}>
              {String(filteredCirculars.length).padStart(2, '0')}
            </span>
            <span className={styles.countLabel}>
              Matching
              <br />
              Circulars
            </span>
          </div>

          <span className={styles.accentBar} aria-hidden="true" />
        </header>

        <div className={styles.controlsBar}>
          <div className={styles.controlsTopRow}>
            <CircularSearchBar value={searchQuery} onChange={setSearchQuery} />
            <div className={styles.controlsRightGroup}>
              <Select
                value={selectedYear}
                onChange={setSelectedYear}
                options={yearOptions}
                aria-label="Filter circulars by year"
                className={sharedStyles.yearSelect}
                size="middle"
              />
              {hasActiveFilters ? (
                <Button
                  type="link"
                  onClick={handleClearFilters}
                  style={{ color: '#9F131B', paddingInline: 4 }}
                >
                  Clear Filters
                </Button>
              ) : null}
            </div>
          </div>

          <CircularFilterBar
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />
        </div>

        <CircularDocumentList
          circulars={filteredCirculars}
          onViewPdf={setPreviewDoc}
          onDownloadPdf={handleDownloadPdf}
          onClearFilters={handleClearFilters}
        />

        <PDFPreviewModal
          document={previewDoc}
          onClose={() => setPreviewDoc(null)}
          onDownloadPdf={handleDownloadPdf}
        />
      </div>
    </main>
  );
}

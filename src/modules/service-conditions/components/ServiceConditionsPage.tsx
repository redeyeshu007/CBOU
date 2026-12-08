'use client';

import { useMemo, useState } from 'react';
import { Button, Modal } from 'antd';
import { DownloadOutlined } from '@ant-design/icons';
import {
  SERVICE_CONDITIONS_ARTICLES,
  type ServiceConditionArticle,
  type ServiceConditionCategory,
} from '@/data/service-conditions.data';
import { ServiceConditionsPageHeader } from './ServiceConditionsPageHeader';
import { ServiceConditionsSearch } from './ServiceConditionsSearch';
import { ServiceConditionsList } from './ServiceConditionsList';
import { ServiceConditionsPagination } from './ServiceConditionsPagination';
import styles from './ServiceConditionsPage.module.css';

const PAGE_SIZE = 5;

export function ServiceConditionsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | ServiceConditionCategory>('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedArticle, setSelectedArticle] = useState<ServiceConditionArticle | null>(null);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return SERVICE_CONDITIONS_ARTICLES.filter((article) => {
      if (activeCategory !== 'All' && article.category !== activeCategory) {
        return false;
      }

      if (q) {
        return (
          article.title.toLowerCase().includes(q) ||
          article.excerpt.toLowerCase().includes(q) ||
          article.publicationDate.toLowerCase().includes(q) ||
          (article.circularNumber?.toLowerCase().includes(q) ?? false)
        );
      }

      return true;
    });
  }, [searchQuery, activeCategory]);

  const paginatedArticles = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredArticles.slice(start, start + PAGE_SIZE);
  }, [filteredArticles, currentPage]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (category: 'All' | ServiceConditionCategory) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
    setCurrentPage(1);
  };

  const handleDownloadPdf = (article: ServiceConditionArticle) => {
    if (!article.isPdfAvailable || !article.pdfPath) {
      return;
    }

    const link = window.document.createElement('a');
    link.href = article.pdfPath;
    link.download = article.fileName ?? `${article.slug}.pdf`;
    window.document.body.appendChild(link);
    link.click();
    window.document.body.removeChild(link);
  };

  return (
    <main className={styles.pageWrapper}>
      <div className={styles.container}>
        <ServiceConditionsPageHeader />

        <ServiceConditionsSearch
          searchQuery={searchQuery}
          activeCategory={activeCategory}
          onSearchChange={handleSearchChange}
          onCategoryChange={handleCategoryChange}
        />

        <ServiceConditionsList
          articles={paginatedArticles}
          onSelectArticle={setSelectedArticle}
          onResetFilters={handleResetFilters}
        />

        <ServiceConditionsPagination
          currentPage={currentPage}
          pageSize={PAGE_SIZE}
          total={filteredArticles.length}
          onChange={setCurrentPage}
        />

        <Modal
          open={Boolean(selectedArticle)}
          onCancel={() => setSelectedArticle(null)}
          title={selectedArticle ? selectedArticle.title : 'Service Condition Document'}
          width={760}
          footer={
            selectedArticle
              ? [
                  <Button key="close" onClick={() => setSelectedArticle(null)}>
                    Close
                  </Button>,
                  <Button
                    key="download"
                    type="primary"
                    icon={<DownloadOutlined aria-hidden="true" />}
                    disabled={!selectedArticle.isPdfAvailable}
                    onClick={() => handleDownloadPdf(selectedArticle)}
                    style={
                      selectedArticle.isPdfAvailable
                        ? { backgroundColor: '#9F131B', borderColor: '#9F131B' }
                        : undefined
                    }
                  >
                    {selectedArticle.isPdfAvailable ? 'Download PDF' : 'PDF Pending Upload'}
                  </Button>,
                ]
              : null
          }
        >
          {selectedArticle ? (
            <div>
              <div className={styles.modalMeta}>
                <span className={styles.metaOrg}>{selectedArticle.organisation}</span>
                <span>|</span>
                <time>{selectedArticle.publicationDate}</time>
                {selectedArticle.circularNumber ? (
                  <>
                    <span>|</span>
                    <span>{selectedArticle.circularNumber}</span>
                  </>
                ) : null}
                <span className={styles.metaCategoryTag}>{selectedArticle.category}</span>
              </div>

              <p className={styles.modalBodyText}>{selectedArticle.excerpt}</p>

              {selectedArticle.isPdfAvailable && selectedArticle.pdfPath ? (
                <iframe
                  src={selectedArticle.pdfPath}
                  title={`PDF preview for ${selectedArticle.title}`}
                  className={styles.pdfFrame}
                />
              ) : (
                <div className={styles.modalNotice}>
                  Document Notice: The full PDF circular (
                  <code>{selectedArticle.fileName ?? `${selectedArticle.slug}.pdf`}</code>) has not
                  yet been supplied. Once added to <code>public/documents/</code>, the full PDF
                  viewer and download will be enabled here automatically.
                </div>
              )}
            </div>
          ) : null}
        </Modal>
      </div>
    </main>
  );
}

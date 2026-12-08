import Link from 'next/link';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { ROUTES } from '@/constants/routes.constants';
import type { LegalNewsArticle } from '@/data/legal-news.data';
import { LegalNewsCategoryBadge } from './LegalNewsCategoryBadge';
import { LegalNewsMetadata } from './LegalNewsMetadata';
import styles from './LegalNewsPage.module.css';

interface LegalNewsDetailPageProps {
  article: LegalNewsArticle;
}

export function LegalNewsDetailPage({ article }: LegalNewsDetailPageProps) {
  return (
    <main className={styles.pageWrapper}>
      <div className={styles.container}>
        <Link href={ROUTES.LEGAL_NEWS} className={styles.backLink}>
          <ArrowLeftOutlined aria-hidden="true" />
          <span>Back to Legal News</span>
        </Link>

        <article className={styles.detailArticle}>
          <LegalNewsCategoryBadge label={article.category} />
          <h1 className={styles.pageTitle}>{article.title}</h1>
          <LegalNewsMetadata author={article.author} publicationDate={article.publicationDate} />

          {article.isPdfAvailable && article.pdfPath ? (
            <iframe
              src={article.pdfPath}
              title={`PDF document for ${article.title}`}
              className={styles.pdfFrame}
            />
          ) : (
            <div className={styles.detailUnavailableBox}>
              <h2 className={styles.detailUnavailableTitle}>
                Source Legal Digest Pending Upload
              </h2>
              <p className={styles.detailUnavailableText}>
                The full source document for <strong>{article.title}</strong> ({article.author} |{' '}
                {article.publicationDate}) has not yet been uploaded to the repository. Once the
                official PDF or digest is supplied, it will appear here directly.
              </p>
            </div>
          )}
        </article>
      </div>
    </main>
  );
}

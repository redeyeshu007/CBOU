import Link from 'next/link';
import { ArrowLeftOutlined, DownloadOutlined, ExportOutlined } from '@ant-design/icons';
import { ROUTES } from '@/constants/routes.constants';
import type { BankFlagIssue } from '@/data/journals.data';
import { BankFlagCategory } from './BankFlagCategory';
import { BankFlagMetadata } from './BankFlagMetadata';
import { BankFlagAttachment } from './BankFlagAttachment';
import styles from './BankFlagPage.module.css';

interface BankFlagDetailPageProps {
  issue: BankFlagIssue;
}

export function BankFlagDetailPage({ issue }: BankFlagDetailPageProps) {
  return (
    <main className={styles.pageWrapper}>
      <div className={styles.container}>
        <Link href={ROUTES.JOURNALS_BANK_FLAG} className={styles.backLink}>
          <ArrowLeftOutlined aria-hidden="true" />
          <span>Back to Bank Flag</span>
        </Link>

        <article className={styles.detailArticle}>
          <BankFlagCategory label={issue.category} />
          <h1 className={styles.pageTitle}>{issue.title}</h1>
          <BankFlagMetadata
            organisation={issue.organisation}
            publicationDate={issue.publicationDate}
          />
          <BankFlagAttachment fileName={issue.fileName} isPdfAvailable={issue.isPdfAvailable} />

          <p className={styles.detailSummary}>{issue.summary}</p>

          {issue.isPdfAvailable && issue.pdfPath ? (
            <>
              <div className={styles.pdfActionsRow}>
                <a
                  href={issue.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.readMoreLink}
                >
                  <ExportOutlined aria-hidden="true" />
                  <span>Open PDF in Browser</span>
                </a>
                <a
                  href={issue.pdfPath}
                  download={issue.fileName}
                  className={styles.readMoreLink}
                >
                  <DownloadOutlined aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>
              <iframe
                src={issue.pdfPath}
                title={`PDF preview for ${issue.title}`}
                className={styles.pdfFrame}
              />
            </>
          ) : (
            <div className={styles.detailUnavailableBox}>
              <h2 className={styles.detailUnavailableTitle}>
                Bank Flag PDF Edition Pending Upload
              </h2>
              <p className={styles.detailUnavailableText}>
                This entry is a sample placeholder for Canara Bank Employees&apos; Union (CBOU)
                journal archives. Once the official PDF file is placed in{' '}
                <code>public/documents/journals/</code>, it will open and download directly from
                this page.
              </p>
            </div>
          )}
        </article>
      </div>
    </main>
  );
}

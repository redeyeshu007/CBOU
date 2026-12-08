import Link from 'next/link';
import { ArrowRightOutlined } from '@ant-design/icons';
import { ROUTES } from '@/constants/routes.constants';
import type { BankFlagIssue } from '@/data/journals.data';
import { BankFlagCategory } from './BankFlagCategory';
import { BankFlagMetadata } from './BankFlagMetadata';
import { BankFlagAttachment } from './BankFlagAttachment';
import styles from './BankFlagPage.module.css';

interface BankFlagArticleProps {
  issue: BankFlagIssue;
}

export function BankFlagArticle({ issue }: BankFlagArticleProps) {
  return (
    <li className={styles.issueRow}>
      <BankFlagCategory label={issue.category} />

      <h2 className={styles.issueTitle}>
        <Link href={`${ROUTES.JOURNALS_BANK_FLAG}/${issue.slug}`} className={styles.issueTitleLink}>
          {issue.title}
        </Link>
      </h2>

      <BankFlagMetadata
        organisation={issue.organisation}
        publicationDate={issue.publicationDate}
      />

      <BankFlagAttachment fileName={issue.fileName} isPdfAvailable={issue.isPdfAvailable} />

      <div className={styles.issueActions}>
        <Link
          href={`${ROUTES.JOURNALS_BANK_FLAG}/${issue.slug}`}
          className={styles.readMoreLink}
          aria-label={`Read more about ${issue.title}`}
        >
          <span>Read More</span>
          <ArrowRightOutlined style={{ fontSize: 12 }} aria-hidden="true" />
        </Link>
      </div>
    </li>
  );
}

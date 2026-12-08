import { CalendarOutlined } from '@ant-design/icons';
import styles from './BankingNewsPage.module.css';

interface NewsMetadataProps {
  organisation: string;
  publicationDate: string;
}

export function NewsMetadata({ organisation, publicationDate }: NewsMetadataProps) {
  return (
    <div className={styles.metaRow}>
      <span className={styles.metaOrg}>{organisation}</span>
      <span className={styles.metaPipe} aria-hidden="true">
        |
      </span>
      <span className={styles.metaDate}>
        <CalendarOutlined aria-hidden="true" />
        <time>{publicationDate}</time>
      </span>
    </div>
  );
}

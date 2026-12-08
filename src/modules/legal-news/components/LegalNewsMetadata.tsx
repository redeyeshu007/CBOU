import { ClockCircleOutlined } from '@ant-design/icons';
import styles from './LegalNewsPage.module.css';

interface LegalNewsMetadataProps {
  author: string;
  publicationDate: string;
}

export function LegalNewsMetadata({ author, publicationDate }: LegalNewsMetadataProps) {
  return (
    <div className={styles.metaRow}>
      <span className={styles.metaAuthor}>{author}</span>
      <span className={styles.metaPipe} aria-hidden="true">
        |
      </span>
      <span className={styles.metaDate}>
        <ClockCircleOutlined aria-hidden="true" />
        <time>{publicationDate}</time>
      </span>
    </div>
  );
}

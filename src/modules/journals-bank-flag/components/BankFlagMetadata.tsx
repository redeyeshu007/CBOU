import { ClockCircleOutlined } from '@ant-design/icons';
import styles from './BankFlagPage.module.css';

interface BankFlagMetadataProps {
  organisation: string;
  publicationDate: string;
}

export function BankFlagMetadata({ organisation, publicationDate }: BankFlagMetadataProps) {
  return (
    <div className={styles.metaRow}>
      <span className={styles.metaOrg}>{organisation}</span>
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

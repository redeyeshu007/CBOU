import { FilePdfOutlined } from '@ant-design/icons';
import styles from './BankFlagPage.module.css';

interface BankFlagAttachmentProps {
  fileName?: string;
  isPdfAvailable: boolean;
}

export function BankFlagAttachment({ fileName, isPdfAvailable }: BankFlagAttachmentProps) {
  if (!isPdfAvailable || !fileName) {
    return null;
  }

  return (
    <div className={styles.attachmentRow}>
      <FilePdfOutlined className={styles.attachmentIcon} aria-hidden="true" />
      <span>{fileName}</span>
    </div>
  );
}

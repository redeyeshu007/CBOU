import { BANK_FLAG_HEADER } from '@/data/journals.data';
import styles from './BankFlagPage.module.css';

export function BankFlagHeader() {
  return (
    <header className={styles.pageHeader}>
      <h1 className={styles.pageTitle}>{BANK_FLAG_HEADER.title}</h1>
      <p className={styles.pageDescription}>{BANK_FLAG_HEADER.description}</p>
      <span className={styles.accentBar} aria-hidden="true" />
    </header>
  );
}

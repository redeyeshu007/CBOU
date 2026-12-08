import { OFFICE_BEARERS_PAGE_HEADER } from '@/data/office-bearers.data';
import styles from './OfficeBearersPage.module.css';

export function OfficeBearersPageHeader() {
  return (
    <header className={styles.pageHeader}>
      <h1 className={styles.pageTitle}>{OFFICE_BEARERS_PAGE_HEADER.title}</h1>
      <p className={styles.pageDescription}>{OFFICE_BEARERS_PAGE_HEADER.description}</p>
      <span className={styles.accentBar} aria-hidden="true" />
    </header>
  );
}

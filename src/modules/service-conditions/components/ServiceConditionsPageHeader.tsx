import { SERVICE_CONDITIONS_HEADER } from '@/data/service-conditions.data';
import styles from './ServiceConditionsPage.module.css';

export function ServiceConditionsPageHeader() {
  return (
    <header className={styles.pageHeader}>
      <div className={styles.headerTextGroup}>
        <h1 className={styles.pageTitle}>{SERVICE_CONDITIONS_HEADER.title}</h1>
        <p className={styles.pageDescription}>{SERVICE_CONDITIONS_HEADER.description}</p>
      </div>
      <span className={styles.accentBar} aria-hidden="true" />
    </header>
  );
}

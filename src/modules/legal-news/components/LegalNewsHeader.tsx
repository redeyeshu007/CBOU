import { LEGAL_NEWS_HEADER } from '@/data/legal-news.data';
import styles from './LegalNewsPage.module.css';

export function LegalNewsHeader() {
  return (
    <header className={styles.pageHeader}>
      <h1 className={styles.pageTitle}>{LEGAL_NEWS_HEADER.title}</h1>
      <p className={styles.pageDescription}>{LEGAL_NEWS_HEADER.description}</p>
      <span className={styles.accentBar} aria-hidden="true" />
    </header>
  );
}

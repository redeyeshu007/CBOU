import { BANKING_NEWS_HEADER } from '@/data/banking-news.data';
import styles from './BankingNewsPage.module.css';

export function BankingNewsPageHeader() {
  return (
    <header className={styles.pageHeader}>
      <h1 className={styles.pageTitle}>{BANKING_NEWS_HEADER.title}</h1>
      <p className={styles.pageDescription}>{BANKING_NEWS_HEADER.description}</p>
      <span className={styles.accentBar} aria-hidden="true" />
    </header>
  );
}

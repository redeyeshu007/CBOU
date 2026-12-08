import styles from './BankingNewsPage.module.css';

interface NewsCategoryBadgeProps {
  label?: string;
}

export function NewsCategoryBadge({ label = 'BANKING NEWS' }: NewsCategoryBadgeProps) {
  return <span className={styles.categoryBadge}>{label}</span>;
}

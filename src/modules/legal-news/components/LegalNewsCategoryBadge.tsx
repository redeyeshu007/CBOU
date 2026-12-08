import styles from './LegalNewsPage.module.css';

interface LegalNewsCategoryBadgeProps {
  label?: string;
}

export function LegalNewsCategoryBadge({ label = 'Legal News' }: LegalNewsCategoryBadgeProps) {
  return <span className={styles.categoryBadge}>{label}</span>;
}

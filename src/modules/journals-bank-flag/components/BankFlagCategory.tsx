import styles from './BankFlagPage.module.css';

interface BankFlagCategoryProps {
  label?: string;
}

export function BankFlagCategory({ label = 'Bank Flag' }: BankFlagCategoryProps) {
  return <span className={styles.categoryBadge}>{label}</span>;
}

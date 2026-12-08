import { FOOTER_UNION_STATEMENT } from '@/constants/footer.constants';
import styles from './CBOUFooter.module.css';

export function FooterUnionStatement() {
  return (
    <div className={styles.statementSection}>
      <p className={styles.statementHeadline}>{FOOTER_UNION_STATEMENT.headline}</p>
      <p className={styles.statementSupporting}>{FOOTER_UNION_STATEMENT.supportingLine}</p>
    </div>
  );
}

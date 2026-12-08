import { SOLIDARITY_STATEMENT } from '@/data/about-union.data';
import styles from './AboutUnionPage.module.css';

export function SolidarityStatement() {
  return (
    <section className={styles.solidarityBox} aria-labelledby="solidarity-heading">
      <h2 id="solidarity-heading" className={styles.solidarityHeading}>
        {SOLIDARITY_STATEMENT.heading}
      </h2>
      <p className={styles.solidarityBody}>{SOLIDARITY_STATEMENT.body}</p>
    </section>
  );
}

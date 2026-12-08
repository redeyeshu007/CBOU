import { SKETCHES_FROM_PAST } from '@/data/about-union.data';
import styles from './AboutUnionPage.module.css';

export function UnionHistory() {
  return (
    <section aria-labelledby="sketches-heading">
      <div className={styles.sectionHeader}>
        <h2 id="sketches-heading" className={styles.sectionHeading}>
          Sketches from the Past
        </h2>
        <span className={styles.sectionAccent} aria-hidden="true" />
      </div>

      <ul className={styles.sketchesGrid}>
        {SKETCHES_FROM_PAST.map((item) => (
          <li key={item.id} className={styles.sketchCard}>
            <span className={styles.sketchBullet} aria-hidden="true" />
            <div>
              <h3 className={styles.sketchTitle}>{item.title}</h3>
              <p className={styles.sketchSummary}>{item.summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

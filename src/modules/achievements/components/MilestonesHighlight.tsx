import { MILESTONES_THAT_MADE_A_DIFFERENCE } from '@/data/achievements.data';
import styles from './AchievementsPage.module.css';

export function MilestonesHighlight() {
  return (
    <section aria-labelledby="difference-milestones-heading">
      <div className={styles.sectionHeader}>
        <h2 id="difference-milestones-heading" className={styles.sectionHeading}>
          Milestones That Made a Difference
        </h2>
        <span className={styles.sectionAccent} aria-hidden="true" />
      </div>

      <div className={styles.differenceGrid}>
        {MILESTONES_THAT_MADE_A_DIFFERENCE.map((item) => (
          <article key={item.id} className={styles.differenceCard}>
            <span className={styles.differenceYear}>{item.year}</span>
            <div>
              <h3 className={styles.differenceTitle}>{item.title}</h3>
              <p className={styles.differenceSummary}>{item.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

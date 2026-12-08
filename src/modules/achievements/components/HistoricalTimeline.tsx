import type { ChronologicalMilestone } from '@/data/achievements.data';
import styles from './AchievementsPage.module.css';

interface HistoricalTimelineProps {
  items: ChronologicalMilestone[];
}

export function HistoricalTimeline({ items }: HistoricalTimelineProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="historical-timeline-heading">
      <div className={styles.sectionHeader}>
        <h2 id="historical-timeline-heading" className={styles.sectionHeading}>
          Chronological Historical Timeline
        </h2>
        <span className={styles.sectionAccent} aria-hidden="true" />
      </div>

      <div className={styles.timelineList}>
        {items.map((milestone) => (
          <article key={milestone.id} className={styles.timelineItem}>
            <span className={styles.timelineMarker} aria-hidden="true" />
            <div className={styles.timelineMetaRow}>
              <span className={styles.timelinePeriod}>{milestone.period}</span>
              <span className={styles.timelineAttribution}>{milestone.attribution}</span>
            </div>
            <h3 className={styles.timelineTitle}>{milestone.title}</h3>
            <p className={styles.timelineDesc}>{milestone.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

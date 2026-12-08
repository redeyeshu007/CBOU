import Image from 'next/image';
import { HISTORICAL_TIMELINE } from '@/data/about-union.data';
import styles from './AboutUnionPage.module.css';

export function HistoricalTimeline() {
  return (
    <section aria-labelledby="timeline-heading">
      <div className={styles.sectionHeader}>
        <h2 id="timeline-heading" className={styles.sectionHeading}>
          Our Historical Journey
        </h2>
        <span className={styles.sectionAccent} aria-hidden="true" />
      </div>

      <div className={styles.timelineList}>
        {HISTORICAL_TIMELINE.map((milestone) => (
          <article key={milestone.id} className={styles.timelineItem}>
            <span className={styles.timelineMarker} aria-hidden="true" />
            <div>
              <span className={styles.timelinePeriod}>{milestone.period}</span>
              <h3 className={styles.timelineTitle}>{milestone.title}</h3>
              <p className={styles.timelineDesc}>{milestone.description}</p>
            </div>
            {milestone.imageSrc ? (
              <div className={styles.timelineThumb}>
                <Image
                  src={milestone.imageSrc}
                  alt={milestone.imageAlt ?? milestone.title}
                  fill
                  sizes="(max-width: 767px) 100vw, 180px"
                  className={styles.coverImage}
                />
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}

import Image from 'next/image';
import { STRUGGLE_TIMELINE_ENTRIES } from '@/data/our-struggles.data';
import styles from './OurStrugglesPage.module.css';

export function StruggleTimeline() {
  return (
    <section className={styles.timelineBand} aria-labelledby="struggle-timeline-heading">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 id="struggle-timeline-heading" className={styles.sectionHeading}>
            Chronicle of Struggles &amp; Strikes
          </h2>
          <span className={styles.sectionAccent} aria-hidden="true" />
        </div>

        <div className={styles.timelineContainer}>
          {STRUGGLE_TIMELINE_ENTRIES.map((entry, index) => {
            const isLeftContent = index % 2 === 0;

            const contentBlock = (
              <article className={styles.timelineContent}>
                <time className={styles.timelineDate}>{entry.dateLabel}</time>
                <h3 className={styles.timelineTitle}>{entry.title}</h3>
                <p className={styles.timelineDesc}>{entry.description}</p>
              </article>
            );

            const mediaBlock = entry.imageSrc ? (
              <div className={styles.timelineMedia}>
                <figure className={styles.timelineFigure}>
                  <div className={styles.timelineImageWrap}>
                    <Image
                      src={entry.imageSrc}
                      alt={entry.imageAlt ?? entry.title}
                      fill
                      sizes="(max-width: 991px) 100vw, 44vw"
                      className={styles.coverImage}
                    />
                  </div>
                  {entry.imageCaption ? (
                    <figcaption className={styles.timelineCaption}>{entry.imageCaption}</figcaption>
                  ) : null}
                </figure>
              </div>
            ) : (
              <div />
            );

            return (
              <div key={entry.id} className={styles.timelineRow}>
                {isLeftContent ? (
                  <>
                    {contentBlock}
                    <div className={styles.timelineMarkerCell} aria-hidden="true">
                      <span className={styles.timelineDot} />
                    </div>
                    {mediaBlock}
                  </>
                ) : (
                  <>
                    {mediaBlock}
                    <div className={styles.timelineMarkerCell} aria-hidden="true">
                      <span className={styles.timelineDot} />
                    </div>
                    {contentBlock}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

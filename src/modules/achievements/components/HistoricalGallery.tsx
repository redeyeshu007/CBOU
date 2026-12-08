'use client';

import { Image } from 'antd';
import { HISTORICAL_GALLERY_ITEMS } from '@/data/achievements.data';
import styles from './AchievementsPage.module.css';

export function HistoricalGallery() {
  return (
    <section aria-labelledby="historical-gallery-heading">
      <div className={styles.sectionHeader}>
        <h2 id="historical-gallery-heading" className={styles.sectionHeading}>
          Movement &amp; Organisational Highlights
        </h2>
        <span className={styles.sectionAccent} aria-hidden="true" />
      </div>

      <Image.PreviewGroup>
        <div className={styles.galleryGrid}>
          {HISTORICAL_GALLERY_ITEMS.map((item) => (
            <figure key={item.id} className={styles.galleryCard}>
              <Image
                src={item.src}
                alt={item.alt}
                width="100%"
                height={180}
                style={{ objectFit: 'cover' }}
              />
              <figcaption className={styles.galleryCaption}>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </Image.PreviewGroup>
    </section>
  );
}

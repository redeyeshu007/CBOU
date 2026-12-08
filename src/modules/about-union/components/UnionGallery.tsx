'use client';

import { Image } from 'antd';
import { UNION_GALLERY_PHOTOS } from '@/data/about-union.data';
import styles from './AboutUnionPage.module.css';

export function UnionGallery() {
  return (
    <section aria-labelledby="org-journey-heading">
      <div className={styles.sectionHeader}>
        <h2 id="org-journey-heading" className={styles.sectionHeading}>
          Our Organisational Journey
        </h2>
        <span className={styles.sectionAccent} aria-hidden="true" />
      </div>

      <Image.PreviewGroup>
        <div className={styles.galleryGrid}>
          {UNION_GALLERY_PHOTOS.map((photo) => (
            <figure
              key={photo.id}
              className={
                photo.featured
                  ? `${styles.galleryCard} ${styles.galleryCardFeatured}`
                  : styles.galleryCard
              }
              style={{ margin: 0 }}
            >
              <div className={styles.galleryImageWrap}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width="100%"
                  height={210}
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <figcaption className={styles.galleryCaption}>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </Image.PreviewGroup>
    </section>
  );
}

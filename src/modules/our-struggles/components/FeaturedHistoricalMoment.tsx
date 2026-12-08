import Image from 'next/image';
import { FEATURED_HISTORICAL_MOMENT } from '@/data/our-struggles.data';
import styles from './OurStrugglesPage.module.css';

export function FeaturedHistoricalMoment() {
  return (
    <section className={styles.featuredBand} aria-labelledby="featured-moment-heading">
      <div className={styles.container}>
        <div className={styles.featuredGrid}>
          <div>
            <span className={styles.featuredEyebrow}>{FEATURED_HISTORICAL_MOMENT.eyebrow}</span>
            <h2 id="featured-moment-heading" className={styles.featuredHeading}>
              {FEATURED_HISTORICAL_MOMENT.title}
            </h2>
            <p className={styles.featuredStatement}>{FEATURED_HISTORICAL_MOMENT.statement}</p>
          </div>

          <div className={styles.featuredImageWrap}>
            <Image
              src={FEATURED_HISTORICAL_MOMENT.imageSrc}
              alt={FEATURED_HISTORICAL_MOMENT.imageAlt}
              fill
              sizes="(max-width: 1199px) 100vw, 480px"
              className={styles.coverImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

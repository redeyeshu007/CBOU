import Link from 'next/link';
import { ArrowRightOutlined } from '@ant-design/icons';
import { STRUGGLE_ARCHIVE_LINKS } from '@/data/our-struggles.data';
import styles from './OurStrugglesPage.module.css';

export function HistoricalArchive() {
  return (
    <section className={styles.archiveBand} aria-labelledby="historical-archive-heading">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 id="historical-archive-heading" className={styles.sectionHeading}>
            Explore Our Struggle History
          </h2>
          <span className={styles.sectionAccent} aria-hidden="true" />
        </div>

        <div className={styles.archiveGrid}>
          {STRUGGLE_ARCHIVE_LINKS.map((item) => (
            <Link key={item.id} href={item.href} className={styles.archiveCard}>
              <div>
                <span className={styles.archiveCategory}>{item.category}</span>
                <h3 className={styles.archiveTitle}>{item.title}</h3>
                <p className={styles.archiveDesc}>{item.description}</p>
              </div>
              <ArrowRightOutlined className={styles.archiveArrow} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

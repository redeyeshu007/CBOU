import Image from 'next/image';
import { UNION_IDENTITY } from '@/constants/navigation.constants';
import { UnionLogo } from './UnionLogo';
import styles from './BrandMasthead.module.css';

export function BrandMasthead() {
  return (
    <div className={styles.masthead}>
      <div className={styles.photoStage}>
        <Image
          src="/images/news/featured-news.jpg"
          alt={UNION_IDENTITY.bannerAlt}
          fill
          sizes="100vw"
          priority
          className={styles.bannerImage}
        />
        <div className={styles.photoScrim} aria-hidden="true" />
      </div>

      <div className={styles.ribbonContainer}>
        <div className={styles.ribbonBar}>
          <UnionLogo />
          <div className={styles.titleBlock}>
            <p className={styles.orgName}>Canara Bank Employees&apos; Union</p>
            <span className={styles.regd}>{UNION_IDENTITY.registration}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

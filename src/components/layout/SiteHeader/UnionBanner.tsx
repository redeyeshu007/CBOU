import Image from 'next/image';
import { UNION_IDENTITY } from '@/constants/navigation.constants';
import styles from './BrandMasthead.module.css';

export function UnionBanner() {
  return (
    <div className={styles.bannerWrapper}>
      <Image
        src={UNION_IDENTITY.bannerSrc}
        alt={UNION_IDENTITY.bannerAlt}
        fill
        sizes="(max-width: 991px) 100vw, (max-width: 1199px) 420px, 560px"
        priority
        className={styles.bannerImage}
      />
    </div>
  );
}

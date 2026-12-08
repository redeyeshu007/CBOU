import Image from 'next/image';
import Link from 'next/link';
import type { PromoBannerConfig } from '@/types/news.types';
import styles from './RecentNewsSection.module.css';

interface CBOUPromotionalBannerProps {
  banner: PromoBannerConfig;
}

export function CBOUPromotionalBanner({ banner }: CBOUPromotionalBannerProps) {
  return (
    <div className={styles.rightCol}>
      <Link
        href={banner.href}
        className={styles.promoBanner}
        aria-label={`${banner.organizationName} — ${banner.lineOne} ${banner.lineTwo} ${banner.lineThree}`}
      >
        <div className={styles.promoBrandBlock}>
          <Image
            src={banner.logoSrc}
            alt={banner.logoAlt}
            width={108}
            height={108}
            unoptimized
            className={styles.promoLogo}
          />
          <div>
            <p className={styles.promoOrgName}>{banner.organizationName}</p>
            <span className={styles.promoRegd}>{banner.registrationLabel}</span>
          </div>
        </div>

        <div className={styles.promoMessageBlock}>
          <span className={styles.promoOutlineLarge}>{banner.lineOne}</span>
          <span className={styles.promoSolidMiddle}>{banner.lineTwo}</span>
          <span className={styles.promoOutlineXL}>{banner.lineThree}</span>
        </div>

        <div className={styles.promoVisualWrapper}>
          <Image
            src={banner.visualSrc}
            alt={banner.visualAlt}
            fill
            sizes="(max-width: 767px) 132px, 168px"
            className={styles.promoVisualImage}
          />
        </div>
      </Link>
    </div>
  );
}

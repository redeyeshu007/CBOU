import Image from 'next/image';
import Link from 'next/link';
import type { SecondaryNewsItem } from '@/types/news.types';
import styles from './RecentNewsSection.module.css';

interface SecondaryNewsCardProps {
  item: SecondaryNewsItem;
}

export function SecondaryNewsCard({ item }: SecondaryNewsCardProps) {
  return (
    <Link href={item.href} className={styles.secondaryCard}>
      <Image
        src={item.imageSrc}
        alt={item.imageAlt}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1199px) 33vw, 25vw"
        className={styles.secondaryImage}
      />
      <div className={styles.secondaryOverlay} aria-hidden="true" />
      <div className={styles.secondaryContent}>
        <time className={styles.secondaryDate}>{item.date}</time>
        <h3 className={styles.secondaryHeadline}>{item.headline}</h3>
        <span className={styles.secondaryReadMore}>Read More ...</span>
      </div>
    </Link>
  );
}

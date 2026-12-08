import Image from 'next/image';
import Link from 'next/link';
import type { FeaturedNewsItem } from '@/types/news.types';
import styles from './RecentNewsSection.module.css';

interface FeaturedNewsCardProps {
  item: FeaturedNewsItem;
}

export function FeaturedNewsCard({ item }: FeaturedNewsCardProps) {
  return (
    <Link href={item.href} className={styles.featuredCard}>
      <Image
        src={item.imageSrc}
        alt={item.imageAlt}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1199px) 66vw, 52vw"
        className={styles.featuredImage}
      />
      <div className={styles.featuredOverlay} aria-hidden="true" />
      <div className={styles.featuredContent}>
        <span className={styles.categoryBadge}>{item.category}</span>
        <h3 className={styles.featuredHeadline}>{item.headline}</h3>
        <p className={styles.featuredDescription}>{item.description}</p>
        <div className={styles.featuredFooter}>
          <time>{item.date}</time>
          <span className={styles.featuredReadMore}>Read More ...</span>
        </div>
      </div>
    </Link>
  );
}

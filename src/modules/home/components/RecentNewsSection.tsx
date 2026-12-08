import {
  CBOU_PROMO_BANNER_DATA,
  FEATURED_NEWS_DATA,
  RECENT_NEWS_LIST,
  SECONDARY_NEWS_DATA,
} from '@/data/recent-news.data';
import type {
  FeaturedNewsItem,
  PromoBannerConfig,
  RecentNewsItem,
  SecondaryNewsItem,
} from '@/types/news.types';
import { RecentNewsTicker } from './RecentNewsTicker';
import { FeaturedNewsCard } from './FeaturedNewsCard';
import { SecondaryNewsCard } from './SecondaryNewsCard';
import { CBOUPromotionalBanner } from './CBOUPromotionalBanner';
import styles from './RecentNewsSection.module.css';

interface RecentNewsSectionProps {
  recentNews?: RecentNewsItem[];
  featuredNews?: FeaturedNewsItem;
  secondaryNews?: SecondaryNewsItem[];
  promoBanner?: PromoBannerConfig;
}

export function RecentNewsSection({
  recentNews = RECENT_NEWS_LIST,
  featuredNews = FEATURED_NEWS_DATA,
  secondaryNews = SECONDARY_NEWS_DATA,
  promoBanner = CBOU_PROMO_BANNER_DATA,
}: RecentNewsSectionProps) {
  return (
    <section className={styles.section} aria-label="Recent News and Featured Updates">
      <div className={styles.container}>
        <div className={styles.layoutGrid}>
          <RecentNewsTicker items={recentNews} />

          <div className={styles.centreCol}>
            <FeaturedNewsCard item={featuredNews} />
            <div className={styles.secondaryGrid}>
              {secondaryNews.map((item) => (
                <SecondaryNewsCard key={item.id} item={item} />
              ))}
            </div>
          </div>

          <CBOUPromotionalBanner banner={promoBanner} />
        </div>
      </div>
    </section>
  );
}

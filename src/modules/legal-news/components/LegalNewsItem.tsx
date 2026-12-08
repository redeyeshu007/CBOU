import Link from 'next/link';
import { ArrowRightOutlined } from '@ant-design/icons';
import { ROUTES } from '@/constants/routes.constants';
import type { LegalNewsArticle } from '@/data/legal-news.data';
import { LegalNewsCategoryBadge } from './LegalNewsCategoryBadge';
import { LegalNewsMetadata } from './LegalNewsMetadata';
import styles from './LegalNewsPage.module.css';

interface LegalNewsItemProps {
  article: LegalNewsArticle;
}

export function LegalNewsItem({ article }: LegalNewsItemProps) {
  return (
    <li className={styles.articleRow}>
      <LegalNewsCategoryBadge label={article.category} />

      <h2 className={styles.articleTitle}>
        <Link href={`${ROUTES.LEGAL_NEWS}/${article.slug}`} className={styles.articleTitleLink}>
          {article.title}
        </Link>
      </h2>

      <LegalNewsMetadata author={article.author} publicationDate={article.publicationDate} />

      <Link
        href={`${ROUTES.LEGAL_NEWS}/${article.slug}`}
        className={styles.readMoreLink}
        aria-label={`Read more about ${article.title}`}
      >
        <span>Read More</span>
        <ArrowRightOutlined style={{ fontSize: 12 }} aria-hidden="true" />
      </Link>
    </li>
  );
}

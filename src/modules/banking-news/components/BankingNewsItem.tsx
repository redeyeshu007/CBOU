import Link from 'next/link';
import { ROUTES } from '@/constants/routes.constants';
import type { BankingNewsArticle } from '@/data/banking-news.data';
import { NewsCategoryBadge } from './NewsCategoryBadge';
import { NewsMetadata } from './NewsMetadata';
import { ReadMoreButton } from './ReadMoreButton';
import styles from './BankingNewsPage.module.css';

interface BankingNewsItemProps {
  article: BankingNewsArticle;
}

export function BankingNewsItem({ article }: BankingNewsItemProps) {
  return (
    <li className={styles.newsItem}>
      <NewsCategoryBadge label={article.category} />

      <h2 className={styles.articleTitle}>
        <Link href={`${ROUTES.BANKING_NEWS}/${article.slug}`} className={styles.articleTitleLink}>
          {article.title}
        </Link>
      </h2>

      <NewsMetadata organisation={article.organisation} publicationDate={article.publicationDate} />

      <ReadMoreButton slug={article.slug} title={article.title} />
    </li>
  );
}

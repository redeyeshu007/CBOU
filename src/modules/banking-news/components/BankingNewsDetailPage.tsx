import Link from 'next/link';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { ROUTES } from '@/constants/routes.constants';
import type { BankingNewsArticle } from '@/data/banking-news.data';
import { NewsCategoryBadge } from './NewsCategoryBadge';
import { NewsMetadata } from './NewsMetadata';
import styles from './BankingNewsPage.module.css';

interface BankingNewsDetailPageProps {
  article: BankingNewsArticle;
}

export function BankingNewsDetailPage({ article }: BankingNewsDetailPageProps) {
  return (
    <main className={styles.pageWrapper}>
      <div className={styles.container}>
        <Link href={ROUTES.BANKING_NEWS} className={styles.backLink}>
          <ArrowLeftOutlined aria-hidden="true" />
          <span>Back to Banking News</span>
        </Link>

        <article className={styles.detailArticle}>
          <NewsCategoryBadge label={article.category} />
          <h1 className={styles.pageTitle}>{article.title}</h1>
          <NewsMetadata
            organisation={article.organisation}
            publicationDate={article.publicationDate}
          />

          <div className={styles.detailBody}>
            {article.content.map((paragraph, index) => (
              <p key={index} style={{ margin: 0 }}>
                {paragraph}
              </p>
            ))}
          </div>

          {article.isPlaceholderContent ? (
            <div className={styles.detailNotice}>
              Editorial Notice: Complete bulletin content and supporting documents for{' '}
              <strong>{article.title}</strong> will be displayed here once supplied in official
              union records.
            </div>
          ) : null}
        </article>
      </div>
    </main>
  );
}

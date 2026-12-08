import styles from './ServiceConditionsPage.module.css';

interface ArticleExcerptProps {
  excerpt: string;
}

export function ArticleExcerpt({ excerpt }: ArticleExcerptProps) {
  return <p className={styles.excerpt}>{excerpt}</p>;
}

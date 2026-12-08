import Link from 'next/link';
import { ArrowRightOutlined } from '@ant-design/icons';
import { ROUTES } from '@/constants/routes.constants';
import styles from './BankingNewsPage.module.css';

interface ReadMoreButtonProps {
  slug: string;
  title: string;
}

export function ReadMoreButton({ slug, title }: ReadMoreButtonProps) {
  return (
    <Link
      href={`${ROUTES.BANKING_NEWS}/${slug}`}
      className={styles.readMoreLink}
      aria-label={`Read more about ${title}`}
    >
      <span>Read More</span>
      <ArrowRightOutlined style={{ fontSize: 12 }} aria-hidden="true" />
    </Link>
  );
}

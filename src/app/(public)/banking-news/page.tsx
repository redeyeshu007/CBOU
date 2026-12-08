import type { Metadata } from 'next';
import { BANKING_NEWS_HEADER } from '@/data/banking-news.data';
import { BankingNewsLayout } from '@/modules/banking-news';

export const metadata: Metadata = {
  title: 'Banking News',
  description: BANKING_NEWS_HEADER.description,
};

export default function BankingNewsRoute() {
  return <BankingNewsLayout />;
}

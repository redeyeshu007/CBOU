import type { Metadata } from 'next';
import { LEGAL_NEWS_HEADER } from '@/data/legal-news.data';
import { LegalNewsPage } from '@/modules/legal-news';

export const metadata: Metadata = {
  title: LEGAL_NEWS_HEADER.title,
  description: LEGAL_NEWS_HEADER.description,
};

export default function LegalNewsRoute() {
  return <LegalNewsPage />;
}

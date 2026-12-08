import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BANKING_NEWS_DATA } from '@/data/banking-news.data';
import { BankingNewsDetailPage } from '@/modules/banking-news';

interface BankingNewsDetailRouteProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BANKING_NEWS_DATA.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: BankingNewsDetailRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const article = BANKING_NEWS_DATA.find((item) => item.slug === slug);
  if (!article) {
    return { title: 'Banking News' };
  }
  return {
    title: article.title,
    description: article.content[0] ?? article.title,
  };
}

export default async function BankingNewsDetailRoute({
  params,
}: BankingNewsDetailRouteProps) {
  const { slug } = await params;
  const article = BANKING_NEWS_DATA.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  return <BankingNewsDetailPage article={article} />;
}

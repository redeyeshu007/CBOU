import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LEGAL_NEWS_DATA } from '@/data/legal-news.data';
import { LegalNewsDetailPage } from '@/modules/legal-news';

interface LegalNewsDetailRouteProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return LEGAL_NEWS_DATA.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: LegalNewsDetailRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const article = LEGAL_NEWS_DATA.find((item) => item.slug === slug);
  if (!article) {
    return { title: 'Legal News' };
  }
  return {
    title: article.title,
    description: `${article.title} — ${article.author} | ${article.publicationDate}`,
  };
}

export default async function LegalNewsDetailRoute({
  params,
}: LegalNewsDetailRouteProps) {
  const { slug } = await params;
  const article = LEGAL_NEWS_DATA.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  return <LegalNewsDetailPage article={article} />;
}

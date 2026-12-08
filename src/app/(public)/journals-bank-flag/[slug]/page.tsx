import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BANK_FLAG_DATA } from '@/data/journals.data';
import { BankFlagDetailPage } from '@/modules/journals-bank-flag';

interface BankFlagDetailRouteProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BANK_FLAG_DATA.map((issue) => ({ slug: issue.slug }));
}

export async function generateMetadata({
  params,
}: BankFlagDetailRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const issue = BANK_FLAG_DATA.find((item) => item.slug === slug);
  if (!issue) {
    return { title: 'Bank Flag' };
  }
  return {
    title: issue.title,
    description: issue.summary,
  };
}

export default async function BankFlagDetailRoute({ params }: BankFlagDetailRouteProps) {
  const { slug } = await params;
  const issue = BANK_FLAG_DATA.find((item) => item.slug === slug);

  if (!issue) {
    notFound();
  }

  return <BankFlagDetailPage issue={issue} />;
}

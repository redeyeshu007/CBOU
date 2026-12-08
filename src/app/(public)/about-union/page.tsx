import type { Metadata } from 'next';
import { ABOUT_PAGE_HEADER } from '@/data/about-union.data';
import { AboutUnionPage } from '@/modules/about-union';

export const metadata: Metadata = {
  title: ABOUT_PAGE_HEADER.title,
  description: ABOUT_PAGE_HEADER.description,
};

export default function AboutUnionRoute() {
  return <AboutUnionPage />;
}

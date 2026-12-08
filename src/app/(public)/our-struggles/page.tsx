import type { Metadata } from 'next';
import { STRUGGLES_PAGE_INTRO } from '@/data/our-struggles.data';
import { OurStrugglesPage } from '@/modules/our-struggles';

export const metadata: Metadata = {
  title: STRUGGLES_PAGE_INTRO.title,
  description: STRUGGLES_PAGE_INTRO.description,
};

export default function OurStrugglesRoute() {
  return <OurStrugglesPage />;
}

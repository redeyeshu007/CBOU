import type { Metadata } from 'next';
import { DEMANDS_PAGE_INTRO } from '@/data/what-we-demand.data';
import { WhatWeDemandPage } from '@/modules/what-we-demand';

export const metadata: Metadata = {
  title: DEMANDS_PAGE_INTRO.title,
  description: DEMANDS_PAGE_INTRO.description,
};

export default function WhatWeDemandRoute() {
  return <WhatWeDemandPage />;
}

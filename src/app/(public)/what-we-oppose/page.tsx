import type { Metadata } from 'next';
import { WHAT_WE_OPPOSE_HERO } from '@/data/what-we-oppose.data';
import { WhatWeOpposePage } from '@/modules/what-we-oppose';

export const metadata: Metadata = {
  title: WHAT_WE_OPPOSE_HERO.title,
  description: WHAT_WE_OPPOSE_HERO.description,
};

export default function WhatWeOpposeRoute() {
  return <WhatWeOpposePage />;
}

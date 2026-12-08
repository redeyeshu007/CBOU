import type { Metadata } from 'next';
import { LEADERS_PAGE_HEADER } from '@/data/leaders.data';
import { LeadersPage } from '@/modules/leaders';

export const metadata: Metadata = {
  title: 'Leaders',
  description: LEADERS_PAGE_HEADER.description,
};

export default function LeadersRoute() {
  return <LeadersPage />;
}

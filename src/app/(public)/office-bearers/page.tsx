import type { Metadata } from 'next';
import { OFFICE_BEARERS_PAGE_HEADER } from '@/data/office-bearers.data';
import { OfficeBearersPage } from '@/modules/office-bearers';

export const metadata: Metadata = {
  title: 'Office Bearers',
  description: OFFICE_BEARERS_PAGE_HEADER.description,
};

export default function OfficeBearersRoute() {
  return <OfficeBearersPage />;
}

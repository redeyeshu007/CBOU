import { Suspense } from 'react';
import type { Metadata } from 'next';
import { CircularsArchivePage } from '@/modules/circulars';

export const metadata: Metadata = {
  title: 'Circulars',
  description:
    'Browse, search, and review CBOU union circulars, welfare announcements, and service condition notices.',
};

export default function CircularsRoute() {
  return (
    <Suspense fallback={<main />}>
      <CircularsArchivePage />
    </Suspense>
  );
}

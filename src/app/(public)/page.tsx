import type { Metadata } from 'next';
import { LatestPostsSection, RecentNewsSection } from '@/modules/home';
import { ImportantCircularsSection } from '@/modules/circulars';

export const metadata: Metadata = {
  title: 'Home',
};

export default function HomePage() {
  return (
    <main>
      <LatestPostsSection />
      <RecentNewsSection />
      <ImportantCircularsSection />
    </main>
  );
}

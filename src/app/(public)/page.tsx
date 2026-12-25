import type { Metadata } from 'next';
import { WelcomeCelebrationModal } from '@/components/common/WelcomeCelebrationModal';
import { LatestPostsSection, RecentNewsSection } from '@/modules/home';
import { ImportantCircularsSection } from '@/modules/circulars';

export const metadata: Metadata = {
  title: 'Home',
};

export default function HomePage() {
  return (
    <main>
      <WelcomeCelebrationModal />
      <LatestPostsSection />
      <RecentNewsSection />
      <ImportantCircularsSection />
    </main>
  );
}

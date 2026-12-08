import type { Metadata } from 'next';
import { ACHIEVEMENTS_PAGE_HEADER } from '@/data/achievements.data';
import { AchievementsPage } from '@/modules/achievements';

export const metadata: Metadata = {
  title: ACHIEVEMENTS_PAGE_HEADER.title,
  description: ACHIEVEMENTS_PAGE_HEADER.description,
};

export default function AchievementsRoute() {
  return <AchievementsPage />;
}

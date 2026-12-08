import { HistoricalIntroduction } from './HistoricalIntroduction';
import { StruggleTimeline } from './StruggleTimeline';
import { FeaturedHistoricalMoment } from './FeaturedHistoricalMoment';
import { StruggleHighlights } from './StruggleHighlights';
import { HistoricalArchive } from './HistoricalArchive';
import styles from './OurStrugglesPage.module.css';

export function OurStrugglesPage() {
  return (
    <main className={styles.pageWrapper}>
      <HistoricalIntroduction />
      <StruggleTimeline />
      <FeaturedHistoricalMoment />
      <StruggleHighlights />
      <HistoricalArchive />
    </main>
  );
}

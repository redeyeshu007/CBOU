import { ABOUT_PAGE_HEADER } from '@/data/about-union.data';
import { AboutPaletteBanner } from '@/modules/home';
import { AboutIntroduction } from './AboutIntroduction';
import { UnionHistory } from './UnionHistory';
import { HistoricalTimeline } from './HistoricalTimeline';
import { UnionCoreValues } from './UnionCoreValues';
import { UnionGallery } from './UnionGallery';
import { SolidarityStatement } from './SolidarityStatement';
import { RecentPostsSidebar } from './RecentPostsSidebar';
import styles from './AboutUnionPage.module.css';

export function AboutUnionPage() {
  return (
    <main>
      <AboutPaletteBanner />

      <div className={styles.pageWrapper}>
        <div className={styles.container}>
          <div className={styles.twoColLayout}>
            <div className={styles.mainColumn}>
              <header className={styles.pageHeader}>
                <h1 className={styles.pageTitle}>{ABOUT_PAGE_HEADER.title}</h1>
                <p className={styles.pageSubtitle}>{ABOUT_PAGE_HEADER.description}</p>
                <span className={styles.accentBar} aria-hidden="true" />
              </header>

              <AboutIntroduction />
              <UnionHistory />
              <HistoricalTimeline />
              <UnionCoreValues />
              <UnionGallery />
              <SolidarityStatement />
            </div>

            <RecentPostsSidebar />
          </div>
        </div>
      </div>
    </main>
  );
}

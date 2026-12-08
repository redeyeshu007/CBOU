'use client';

import { useMemo, useState } from 'react';
import { Button, Empty } from 'antd';
import {
  ACHIEVEMENTS_PAGE_HEADER,
  ACHIEVEMENT_HIGHLIGHT_CARDS,
  HISTORICAL_ACHIEVEMENTS_TIMELINE,
} from '@/data/achievements.data';
import { AchievementsIntroduction } from './AchievementsIntroduction';
import { AchievementCards } from './AchievementCards';
import { MilestonesHighlight } from './MilestonesHighlight';
import { HistoricalTimeline } from './HistoricalTimeline';
import { HistoricalGallery } from './HistoricalGallery';
import { RecentPostsSidebar } from './RecentPostsSidebar';
import styles from './AchievementsPage.module.css';

export function AchievementsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const query = searchQuery.trim().toLowerCase();

  const filteredCards = useMemo(() => {
    if (!query) {
      return ACHIEVEMENT_HIGHLIGHT_CARDS;
    }
    return ACHIEVEMENT_HIGHLIGHT_CARDS.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.year.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query),
    );
  }, [query]);

  const filteredTimeline = useMemo(() => {
    if (!query) {
      return HISTORICAL_ACHIEVEMENTS_TIMELINE;
    }
    return HISTORICAL_ACHIEVEMENTS_TIMELINE.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.period.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query),
    );
  }, [query]);

  const hasResults = filteredCards.length > 0 || filteredTimeline.length > 0;

  return (
    <main className={styles.pageWrapper}>
      <div className={styles.container}>
        <div className={styles.twoColLayout}>
          <div className={styles.mainColumn}>
            <header className={styles.pageHeader}>
              <h1 className={styles.pageTitle}>{ACHIEVEMENTS_PAGE_HEADER.title}</h1>
              <p className={styles.pageSubtitle}>{ACHIEVEMENTS_PAGE_HEADER.description}</p>
              <span className={styles.accentBar} aria-hidden="true" />
            </header>

            <AchievementsIntroduction />

            {hasResults ? (
              <>
                <AchievementCards items={filteredCards} />
                {!query ? <MilestonesHighlight /> : null}
                <HistoricalTimeline items={filteredTimeline} />
                {!query ? <HistoricalGallery /> : null}
              </>
            ) : (
              <div className={styles.emptySearchBox}>
                <Empty
                  description={`No achievement milestones matched "${searchQuery}".`}
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                >
                  <Button
                    type="default"
                    onClick={() => setSearchQuery('')}
                    style={{ borderColor: '#9F131B', color: '#9F131B' }}
                  >
                    Clear Search
                  </Button>
                </Empty>
              </div>
            )}
          </div>

          <RecentPostsSidebar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        </div>
      </div>
    </main>
  );
}

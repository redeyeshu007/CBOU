import { WHAT_WE_OPPOSE_HERO } from '@/data/what-we-oppose.data';
import styles from './WhatWeOpposePage.module.css';

export function WhatWeOpposeHero() {
  return (
    <header className={styles.heroSection}>
      <div className={styles.heroTextGroup}>
        <span className={styles.eyebrow}>{WHAT_WE_OPPOSE_HERO.eyebrow}</span>
        <h1 className={styles.pageTitle}>{WHAT_WE_OPPOSE_HERO.title}</h1>
        <p className={styles.pageDescription}>{WHAT_WE_OPPOSE_HERO.description}</p>
      </div>

      <div className={styles.heroSummaryBox} aria-label="Nine core policy positions">
        <span className={styles.heroSummaryCount}>{WHAT_WE_OPPOSE_HERO.summaryCount}</span>
        <span className={styles.heroSummaryLabel}>{WHAT_WE_OPPOSE_HERO.summaryLabel}</span>
      </div>

      <span className={styles.accentBar} aria-hidden="true" />
    </header>
  );
}

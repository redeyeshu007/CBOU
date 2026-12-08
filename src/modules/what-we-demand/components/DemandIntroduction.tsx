import { FileTextOutlined } from '@ant-design/icons';
import { DEMANDS_PAGE_INTRO } from '@/data/what-we-demand.data';
import styles from './WhatWeDemandPage.module.css';

export function DemandIntroduction() {
  return (
    <section className={styles.introSection} aria-labelledby="what-we-demand-heading">
      <div className={styles.container}>
        <div className={styles.introInner}>
          <div className={styles.introText}>
            <span className={styles.eyebrow}>{DEMANDS_PAGE_INTRO.eyebrow}</span>
            <h1 id="what-we-demand-heading" className={styles.pageTitle}>
              {DEMANDS_PAGE_INTRO.title}
            </h1>
            <p className={styles.pageDescription}>{DEMANDS_PAGE_INTRO.description}</p>
          </div>

          <div className={styles.introBadge}>
            <FileTextOutlined className={styles.introBadgeIcon} aria-hidden="true" />
            <span className={styles.introBadgeLabel}>
              Union Demands &amp;
              <br />
              Action Agenda
            </span>
          </div>

          <span className={styles.accentBar} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

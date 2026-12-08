import { SafetyCertificateOutlined } from '@ant-design/icons';
import { FEATURED_DEMAND_STATEMENT } from '@/data/what-we-demand.data';
import styles from './WhatWeDemandPage.module.css';

export function FeaturedDemandStatement() {
  return (
    <section className={styles.featuredBand} aria-labelledby="featured-demand-heading">
      <div className={styles.container}>
        <div className={styles.featuredInner}>
          <div className={styles.featuredContent}>
            <span className={styles.featuredEyebrow}>{FEATURED_DEMAND_STATEMENT.eyebrow}</span>
            <h2 id="featured-demand-heading" className={styles.featuredTitle}>
              {FEATURED_DEMAND_STATEMENT.title}
            </h2>
            <p className={styles.featuredStatement}>{FEATURED_DEMAND_STATEMENT.statement}</p>
          </div>

          <div className={styles.featuredEmblem} aria-hidden="true">
            <SafetyCertificateOutlined />
          </div>
        </div>
      </div>
    </section>
  );
}

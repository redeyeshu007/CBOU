import { BankOutlined } from '@ant-design/icons';
import { FEATURED_POSITION } from '@/data/what-we-oppose.data';
import styles from './WhatWeOpposePage.module.css';

export function ProtectingPublicBanking() {
  return (
    <section className={styles.featuredBanner} aria-labelledby="protecting-public-banking-heading">
      <div className={styles.featuredTextWrap}>
        <span className={styles.featuredEyebrow}>{FEATURED_POSITION.eyebrow}</span>
        <h2 id="protecting-public-banking-heading" className={styles.featuredHeading}>
          {FEATURED_POSITION.title}
        </h2>
        <p className={styles.featuredDescription}>{FEATURED_POSITION.description}</p>
      </div>

      <div className={styles.featuredVisual} aria-hidden="true">
        <BankOutlined />
      </div>
    </section>
  );
}

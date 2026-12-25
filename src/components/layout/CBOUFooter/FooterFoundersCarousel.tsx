'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { LeftOutlined, RightOutlined, UserOutlined } from '@ant-design/icons';
import { FOOTER_FOUNDERS } from '@/constants/footer.constants';
import styles from './CBOUFooter.module.css';

const AUTO_ADVANCE_MS = 5500;

export function FooterFoundersCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = FOOTER_FOUNDERS.length;
  const current = FOOTER_FOUNDERS[activeIndex] ?? FOOTER_FOUNDERS[0];

  useEffect(() => {
    if (isPaused || total <= 1) {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  if (!current) {
    return null;
  }

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <div
      className={styles.foundersBand}
      role="region"
      aria-label="Founders and Past Leaders Tribute"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className={styles.foundersContainer}>
        <div className={styles.foundersStage}>
          <div className={styles.foundersNameRow}>
            <span className={styles.foundersEyebrow}>OUR FOUNDERS &amp; PIONEERS</span>
            <h2 className={styles.foundersName}>{current.name}</h2>
          </div>

          <div className={styles.foundersRedBar}>
            <div className={styles.foundersPortraitSlot}>
              {current.portraitAvailable && current.portraitSrc ? (
                <Image
                  src={current.portraitSrc}
                  alt={current.portraitAlt}
                  fill
                  sizes="170px"
                  className={styles.foundersPortraitImg}
                />
              ) : (
                <div className={styles.foundersPortraitPlaceholder}>
                  <UserOutlined style={{ fontSize: 44, color: '#9f131b' }} aria-hidden="true" />
                </div>
              )}
            </div>

            <div className={styles.foundersDetails}>
              <p className={styles.foundersYears}>({current.years})</p>
              <p className={styles.foundersRole}>{current.role}</p>
            </div>
          </div>
        </div>

        <div className={styles.foundersControls}>
          <button
            type="button"
            className={styles.foundersArrowBtn}
            onClick={handlePrev}
            aria-label="Previous founder"
          >
            <LeftOutlined style={{ fontSize: 11 }} aria-hidden="true" />
          </button>

          <div className={styles.foundersDots} role="tablist" aria-label="Select founder">
            {FOOTER_FOUNDERS.map((founder, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={founder.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show ${founder.name}`}
                  className={
                    isActive
                      ? `${styles.foundersDot} ${styles.foundersDotActive}`
                      : styles.foundersDot
                  }
                  onClick={() => setActiveIndex(idx)}
                />
              );
            })}
          </div>

          <button
            type="button"
            className={styles.foundersArrowBtn}
            onClick={handleNext}
            aria-label="Next founder"
          >
            <RightOutlined style={{ fontSize: 11 }} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

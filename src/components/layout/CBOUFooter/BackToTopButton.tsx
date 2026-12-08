'use client';

import { ArrowUpOutlined } from '@ant-design/icons';
import styles from './CBOUFooter.module.css';

export function BackToTopButton() {
  const handleScrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <button
      type="button"
      className={styles.backToTopBtn}
      onClick={handleScrollToTop}
      aria-label="Back to top of page"
    >
      <ArrowUpOutlined aria-hidden="true" />
      <span>Back to Top</span>
    </button>
  );
}

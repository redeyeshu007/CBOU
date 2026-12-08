'use client';

import Image from 'next/image';
import { useEffect } from 'react';
import { usePreloaderLifecycle } from '@/hooks/usePreloaderLifecycle';
import styles from './Preloader.module.css';

export function Preloader() {
  const {
    overlayRef,
    isMounted,
    isExiting,
    handleLogoLoad,
    handleLogoError,
    handleRevealAnimationEnd,
    handleOverlayTransitionEnd,
  } = usePreloaderLifecycle();

  // Handle cached image loads that complete before React attaches onLoad.
  useEffect(() => {
    const img = overlayRef.current?.querySelector('img');
    if (img?.complete) {
      if (img.naturalWidth > 0) {
        handleLogoLoad();
      } else {
        handleLogoError();
      }
    }
  }, [overlayRef, handleLogoLoad, handleLogoError]);

  if (!isMounted) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      className={isExiting ? `${styles.overlay} ${styles.overlayExiting}` : styles.overlay}
      role="status"
      aria-live="polite"
      aria-busy={!isExiting}
      aria-hidden={isExiting}
      aria-label="Loading CBOU Bank Employees Union"
      onTransitionEnd={handleOverlayTransitionEnd}
    >
      <Image
        src="/images/cbou-logo.png"
        alt="CBOU Bank Employees Union Logo"
        width={640}
        height={640}
        priority
        unoptimized
        draggable={false}
        className={styles.logo}
        onLoad={handleLogoLoad}
        onError={handleLogoError}
        onAnimationEnd={handleRevealAnimationEnd}
      />
    </div>
  );
}

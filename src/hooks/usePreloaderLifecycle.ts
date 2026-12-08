'use client';

import type { RefObject } from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';

const MAX_SAFETY_TIMEOUT_MS = 6000;
const EXIT_TRANSITION_MS = 450;
const REDUCED_EXIT_TRANSITION_MS = 150;

export interface PreloaderLifecycleState {
  overlayRef: RefObject<HTMLDivElement | null>;
  isMounted: boolean;
  isExiting: boolean;
  prefersReducedMotion: boolean;
  handleLogoLoad: () => void;
  handleLogoError: () => void;
  handleRevealAnimationEnd: () => void;
  handleOverlayTransitionEnd: () => void;
}

export function usePreloaderLifecycle(): PreloaderLifecycleState {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const [isMounted, setIsMounted] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [isPageReady, setIsPageReady] = useState(false);
  const [isLogoSettled, setIsLogoSettled] = useState(false);
  const [isRevealDone, setIsRevealDone] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const exitTimerRef = useRef<number | null>(null);

  const handleLogoLoad = useCallback(() => {
    setIsLogoSettled(true);
  }, []);

  const handleLogoError = useCallback(() => {
    // Recover gracefully if the logo fails to load so the visitor is never trapped.
    setIsLogoSettled(true);
    setIsRevealDone(true);
  }, []);

  const handleRevealAnimationEnd = useCallback(() => {
    setIsRevealDone(true);
  }, []);

  const handleOverlayTransitionEnd = useCallback(() => {
    if (isExiting) {
      setIsMounted(false);
    }
  }, [isExiting]);

  // Respect prefers-reduced-motion; when enabled, skip waiting on CSS keyframe animation.
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotionPreference = () => {
      setPrefersReducedMotion(mediaQuery.matches);
      if (mediaQuery.matches) {
        setIsRevealDone(true);
      }
    };

    syncMotionPreference();
    mediaQuery.addEventListener('change', syncMotionPreference);
    return () => {
      mediaQuery.removeEventListener('change', syncMotionPreference);
    };
  }, []);

  // Track initial document + font readiness without an arbitrary fixed delay.
  useEffect(() => {
    let cancelled = false;

    const markReady = async () => {
      try {
        if (document.fonts?.ready) {
          await document.fonts.ready;
        }
      } catch {
        // Ignore font readiness errors and proceed.
      }
      if (!cancelled) {
        setIsPageReady(true);
      }
    };

    if (document.readyState === 'complete') {
      void markReady();
    } else {
      const onWindowLoad = () => {
        void markReady();
      };
      window.addEventListener('load', onWindowLoad, { once: true });

      const safetyTimer = window.setTimeout(() => {
        if (!cancelled) {
          setIsPageReady(true);
          setIsLogoSettled(true);
          setIsRevealDone(true);
        }
      }, MAX_SAFETY_TIMEOUT_MS);

      return () => {
        cancelled = true;
        window.removeEventListener('load', onWindowLoad);
        window.clearTimeout(safetyTimer);
      };
    }

    const safetyTimer = window.setTimeout(() => {
      if (!cancelled) {
        setIsPageReady(true);
        setIsLogoSettled(true);
        setIsRevealDone(true);
      }
    }, MAX_SAFETY_TIMEOUT_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
    };
  }, []);

  // Lock background scroll and keyboard interaction while preloader is active; restore on exit/unmount.
  useEffect(() => {
    if (!isMounted || isExiting) {
      return;
    }

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';

    const overlayEl = overlayRef.current;
    const siblings: Array<{ el: HTMLElement; prevInert: boolean }> = [];
    if (overlayEl?.parentElement) {
      for (const child of Array.from(overlayEl.parentElement.children)) {
        if (child !== overlayEl && child instanceof HTMLElement) {
          siblings.push({ el: child, prevInert: child.inert });
          child.inert = true;
        }
      }
    }

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      for (const { el, prevInert } of siblings) {
        el.inert = prevInert;
      }
    };
  }, [isMounted, isExiting]);

  // Trigger fade-out once the page is ready, the logo settled, and the reveal completed.
  useEffect(() => {
    if (!isExiting && isPageReady && isLogoSettled && isRevealDone) {
      setIsExiting(true);
    }
  }, [isExiting, isPageReady, isLogoSettled, isRevealDone]);

  // Fallback unmount timer in case transitionend does not fire.
  useEffect(() => {
    if (!isExiting || !isMounted) {
      return;
    }

    const duration = prefersReducedMotion ? REDUCED_EXIT_TRANSITION_MS : EXIT_TRANSITION_MS;
    exitTimerRef.current = window.setTimeout(() => {
      setIsMounted(false);
    }, duration + 60);

    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, [isExiting, isMounted, prefersReducedMotion]);

  return {
    overlayRef,
    isMounted,
    isExiting,
    prefersReducedMotion,
    handleLogoLoad,
    handleLogoError,
    handleRevealAnimationEnd,
    handleOverlayTransitionEnd,
  };
}

'use client';

import { useEffect, useState } from 'react';
import { PRIVACY_POLICY_SECTIONS } from '@/data/privacy-policy.data';
import { PrivacyPolicyHeader } from './PrivacyPolicyHeader';
import { PrivacyPolicyContent } from './PrivacyPolicyContent';
import { PrivacyTableOfContents } from './PrivacyTableOfContents';
import { PrivacyContactSection } from './PrivacyContactSection';
import styles from './PrivacyPolicyPage.module.css';

export function PrivacyPolicyPage() {
  const [activeId, setActiveId] = useState<string>(
    PRIVACY_POLICY_SECTIONS[0]?.id ?? 'introduction',
  );

  useEffect(() => {
    const elements = PRIVACY_POLICY_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0.01 },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleSelectSection = (id: string) => {
    setActiveId(id);
    const target = document.getElementById(id);
    if (!target) {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <main className={styles.pageWrapper}>
      <div className={styles.container}>
        <PrivacyPolicyHeader />

        <div className={styles.twoColLayout}>
          <div className={styles.documentColumn}>
            <PrivacyTableOfContents
              sections={PRIVACY_POLICY_SECTIONS}
              activeId={activeId}
              onSelectSection={handleSelectSection}
              variant="mobile"
            />

            <PrivacyPolicyContent sections={PRIVACY_POLICY_SECTIONS} />
            <PrivacyContactSection />
          </div>

          <PrivacyTableOfContents
            sections={PRIVACY_POLICY_SECTIONS}
            activeId={activeId}
            onSelectSection={handleSelectSection}
            variant="desktop"
          />
        </div>
      </div>
    </main>
  );
}

'use client';

import { Collapse } from 'antd';
import type { PrivacySectionData } from '@/data/privacy-policy.data';
import styles from './PrivacyPolicyPage.module.css';

interface PrivacyTableOfContentsProps {
  sections: PrivacySectionData[];
  activeId: string;
  onSelectSection: (id: string) => void;
  variant?: 'desktop' | 'mobile';
}

export function PrivacyTableOfContents({
  sections,
  activeId,
  onSelectSection,
  variant = 'desktop',
}: PrivacyTableOfContentsProps) {
  const listMarkup = (
    <ul className={styles.tocList}>
      {sections.map((section) => {
        const isActive = activeId === section.id;
        return (
          <li key={section.id}>
            <button
              type="button"
              className={isActive ? `${styles.tocLink} ${styles.tocLinkActive}` : styles.tocLink}
              onClick={() => onSelectSection(section.id)}
              aria-current={isActive ? 'location' : undefined}
            >
              <span className={styles.tocNumber}>{section.number}</span>
              <span>{section.title}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );

  if (variant === 'mobile') {
    return (
      <div className={styles.mobileTocWrap}>
        <Collapse
          size="small"
          items={[
            {
              key: 'on-this-page',
              label: 'ON THIS PAGE — Policy Sections',
              children: <nav aria-label="Privacy Policy Sections">{listMarkup}</nav>,
            },
          ]}
        />
      </div>
    );
  }

  return (
    <aside className={styles.tocSidebar} aria-label="Privacy Policy Table of Contents">
      <nav className={styles.tocCard}>
        <h2 className={styles.tocHeading}>On This Page</h2>
        {listMarkup}
      </nav>
    </aside>
  );
}

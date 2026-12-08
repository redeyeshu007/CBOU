import type { PrivacySectionData } from '@/data/privacy-policy.data';
import styles from './PrivacyPolicyPage.module.css';

interface PrivacyPolicySectionProps {
  section: PrivacySectionData;
}

export function PrivacyPolicySection({ section }: PrivacyPolicySectionProps) {
  return (
    <section
      id={section.id}
      className={styles.policySection}
      aria-labelledby={`heading-${section.id}`}
    >
      <div className={styles.sectionHeadingRow}>
        <span className={styles.sectionNumber}>{section.number}.</span>
        <h2 id={`heading-${section.id}`} className={styles.sectionTitle}>
          {section.title}
        </h2>
      </div>

      {section.paragraphs.map((paragraph, index) => (
        <p key={index} className={styles.paragraph}>
          {paragraph}
        </p>
      ))}

      {section.bullets && section.bullets.length > 0 ? (
        <ul className={styles.bulletList}>
          {section.bullets.map((bullet, index) => (
            <li key={index} className={styles.bulletItem}>
              {bullet.label ? <strong className={styles.bulletLabel}>{bullet.label}</strong> : null}
              <span>{bullet.text}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {section.note ? <div className={styles.notePanel}>{section.note}</div> : null}
    </section>
  );
}

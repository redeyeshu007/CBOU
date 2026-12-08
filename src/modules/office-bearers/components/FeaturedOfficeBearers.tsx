'use client';

import Image from 'next/image';
import { UserOutlined } from '@ant-design/icons';
import type { OfficeBearer } from '@/types/member.types';
import styles from './OfficeBearersPage.module.css';

interface FeaturedOfficeBearersProps {
  principals: OfficeBearer[];
  onViewDetails: (member: OfficeBearer) => void;
}

export function FeaturedOfficeBearers({
  principals,
  onViewDetails,
}: FeaturedOfficeBearersProps) {
  if (principals.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="principal-office-bearers-heading">
      <div className={styles.sectionHeader}>
        <h2 id="principal-office-bearers-heading" className={styles.sectionHeading}>
          Principal Office Bearers
        </h2>
        <span className={styles.sectionAccent} aria-hidden="true" />
      </div>

      <div className={styles.featuredGrid}>
        {principals.map((member) => (
          <article key={member.id} className={styles.featuredCard}>
            <div className={styles.featuredPortrait}>
              {member.portraitAvailable ? (
                <Image
                  src={member.portraitSrc}
                  alt={member.portraitAlt}
                  fill
                  sizes="180px"
                  className={styles.coverImage}
                />
              ) : (
                <div className={styles.portraitPlaceholder}>
                  <UserOutlined className={styles.placeholderIcon} aria-hidden="true" />
                  <span className={styles.placeholderText}>Portrait Pending</span>
                </div>
              )}
            </div>

            <div className={styles.featuredInfo}>
              <span className={styles.designationPill}>{member.designation}</span>
              <h3 className={styles.featuredName}>{member.name}</h3>
              {member.unitOrCommittee ? (
                <p className={styles.unitText}>{member.unitOrCommittee}</p>
              ) : null}
              <button
                type="button"
                className={styles.profileBtn}
                onClick={() => onViewDetails(member)}
              >
                View Details
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

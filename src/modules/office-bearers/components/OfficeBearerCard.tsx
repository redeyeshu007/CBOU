'use client';

import Image from 'next/image';
import { UserOutlined } from '@ant-design/icons';
import type { OfficeBearer } from '@/types/member.types';
import styles from './OfficeBearersPage.module.css';

interface OfficeBearerCardProps {
  member: OfficeBearer;
  onViewDetails: (member: OfficeBearer) => void;
}

export function OfficeBearerCard({ member, onViewDetails }: OfficeBearerCardProps) {
  return (
    <article className={styles.memberCard}>
      <div className={styles.cardPortrait}>
        {member.portraitAvailable ? (
          <Image
            src={member.portraitSrc}
            alt={member.portraitAlt}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1199px) 48vw, 32vw"
            className={styles.coverImage}
          />
        ) : (
          <div className={styles.portraitPlaceholder}>
            <UserOutlined className={styles.placeholderIcon} aria-hidden="true" />
            <span className={styles.placeholderText}>Official Portrait Pending</span>
          </div>
        )}
      </div>

      <div className={styles.cardBody}>
        <span className={styles.cardDesignation}>{member.designation}</span>
        <h3 className={styles.cardName}>{member.name}</h3>
        {member.unitOrCommittee ? (
          <p className={styles.cardUnit}>{member.unitOrCommittee}</p>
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
  );
}

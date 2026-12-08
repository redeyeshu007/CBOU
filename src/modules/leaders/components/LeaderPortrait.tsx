import Image from 'next/image';
import { UserOutlined } from '@ant-design/icons';
import type { UnionLeader } from '@/types/member.types';
import styles from './LeadersPage.module.css';

interface LeaderPortraitProps {
  leader: UnionLeader;
}

export function LeaderPortrait({ leader }: LeaderPortraitProps) {
  return (
    <div className={styles.portraitContainer}>
      <span className={styles.portraitBadge}>LEADERS</span>

      {leader.portraitAvailable ? (
        <Image
          src={leader.portraitSrc}
          alt={leader.portraitAlt}
          fill
          sizes="(max-width: 991px) 100vw, 45vw"
          className={styles.portraitImage}
        />
      ) : (
        <div className={styles.portraitPlaceholder}>
          <UserOutlined className={styles.portraitPlaceholderIcon} aria-hidden="true" />
          <span className={styles.portraitPlaceholderLabel}>
            Archival Portrait — Pending Official Upload
          </span>
        </div>
      )}
    </div>
  );
}

import type { UnionLeader } from '@/types/member.types';
import styles from './LeadersPage.module.css';

interface LeaderBiographyProps {
  leader: UnionLeader;
}

export function LeaderBiography({ leader }: LeaderBiographyProps) {
  return (
    <>
      <h2 className={styles.leaderName}>{leader.name}</h2>

      <div className={styles.leaderMeta}>
        <span className={styles.metaOrg}>{leader.organisation}</span>
        {leader.publicationDate ? (
          <>
            <span className={styles.metaPipe} aria-hidden="true">
              |
            </span>
            <time>{leader.publicationDate}</time>
          </>
        ) : null}
      </div>

      <p className={styles.leaderExcerpt}>{leader.excerpt}</p>
    </>
  );
}

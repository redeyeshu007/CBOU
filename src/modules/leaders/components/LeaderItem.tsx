import type { UnionLeader } from '@/types/member.types';
import { LeaderPortrait } from './LeaderPortrait';
import { LeaderBiography } from './LeaderBiography';
import { LeaderReadMore } from './LeaderReadMore';
import styles from './LeadersPage.module.css';

interface LeaderItemProps {
  leader: UnionLeader;
  onSelectLeader: (leader: UnionLeader) => void;
}

export function LeaderItem({ leader, onSelectLeader }: LeaderItemProps) {
  return (
    <li className={styles.leaderRow}>
      <LeaderPortrait leader={leader} />

      <div className={styles.bioColumn}>
        <LeaderBiography leader={leader} />
        <LeaderReadMore leader={leader} onSelect={onSelectLeader} />
      </div>
    </li>
  );
}

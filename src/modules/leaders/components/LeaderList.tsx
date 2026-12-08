'use client';

import { Button, Empty } from 'antd';
import type { UnionLeader } from '@/types/member.types';
import { LeaderItem } from './LeaderItem';
import styles from './LeadersPage.module.css';

interface LeaderListProps {
  leaders: UnionLeader[];
  onSelectLeader: (leader: UnionLeader) => void;
  onClearSearch: () => void;
}

export function LeaderList({ leaders, onSelectLeader, onClearSearch }: LeaderListProps) {
  if (leaders.length === 0) {
    return (
      <div className={styles.emptyWrapper}>
        <Empty
          description="No leaders matched your search query."
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        >
          <Button
            type="default"
            onClick={onClearSearch}
            style={{ borderColor: '#9F131B', color: '#9F131B' }}
          >
            Reset Search
          </Button>
        </Empty>
      </div>
    );
  }

  return (
    <ul className={styles.leadersList} aria-label="Historical Union Leaders Directory">
      {leaders.map((leader) => (
        <LeaderItem key={leader.id} leader={leader} onSelectLeader={onSelectLeader} />
      ))}
    </ul>
  );
}

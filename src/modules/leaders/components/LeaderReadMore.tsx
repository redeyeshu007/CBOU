'use client';

import { ArrowRightOutlined } from '@ant-design/icons';
import type { UnionLeader } from '@/types/member.types';
import styles from './LeadersPage.module.css';

interface LeaderReadMoreProps {
  leader: UnionLeader;
  onSelect: (leader: UnionLeader) => void;
}

export function LeaderReadMore({ leader, onSelect }: LeaderReadMoreProps) {
  return (
    <button
      type="button"
      className={styles.readMoreButton}
      onClick={() => onSelect(leader)}
      aria-label={`Read more about ${leader.name}`}
    >
      <span>Read More</span>
      <ArrowRightOutlined style={{ fontSize: 12 }} aria-hidden="true" />
    </button>
  );
}

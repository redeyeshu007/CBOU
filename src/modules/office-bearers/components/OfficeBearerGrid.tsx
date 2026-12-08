'use client';

import { Button, Empty } from 'antd';
import type { OfficeBearer } from '@/types/member.types';
import { OfficeBearerCard } from './OfficeBearerCard';
import styles from './OfficeBearersPage.module.css';

interface OfficeBearerGridProps {
  members: OfficeBearer[];
  onViewDetails: (member: OfficeBearer) => void;
  onResetFilters: () => void;
}

export function OfficeBearerGrid({
  members,
  onViewDetails,
  onResetFilters,
}: OfficeBearerGridProps) {
  if (members.length === 0) {
    return (
      <div className={styles.emptyBox}>
        <Empty
          description="No office bearer records match the selected search or filter."
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        >
          <Button
            type="default"
            onClick={onResetFilters}
            style={{ borderColor: '#9F131B', color: '#9F131B' }}
          >
            Reset Filters
          </Button>
        </Empty>
      </div>
    );
  }

  return (
    <div className={styles.directoryGrid}>
      {members.map((member) => (
        <OfficeBearerCard key={member.id} member={member} onViewDetails={onViewDetails} />
      ))}
    </div>
  );
}

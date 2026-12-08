'use client';

import { useMemo, useState } from 'react';
import { Button, Modal } from 'antd';
import { LEADERS_DATA } from '@/data/leaders.data';
import type { UnionLeader } from '@/types/member.types';
import { LeadersPageHeader } from './LeadersPageHeader';
import { LeaderList } from './LeaderList';
import styles from './LeadersPage.module.css';

export function LeadersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLeader, setSelectedLeader] = useState<UnionLeader | null>(null);

  const filteredLeaders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return LEADERS_DATA;
    }
    return LEADERS_DATA.filter(
      (leader) =>
        leader.name.toLowerCase().includes(q) ||
        leader.organisation.toLowerCase().includes(q),
    );
  }, [searchQuery]);

  return (
    <main className={styles.pageWrapper}>
      <div className={styles.container}>
        <LeadersPageHeader searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        <LeaderList
          leaders={filteredLeaders}
          onSelectLeader={setSelectedLeader}
          onClearSearch={() => setSearchQuery('')}
        />

        <Modal
          open={Boolean(selectedLeader)}
          onCancel={() => setSelectedLeader(null)}
          title={selectedLeader ? selectedLeader.name.toUpperCase() : 'Leader Profile'}
          footer={[
            <Button key="close" onClick={() => setSelectedLeader(null)}>
              Close
            </Button>,
          ]}
        >
          {selectedLeader ? (
            <div>
              <div className={styles.modalMeta}>
                <span className={styles.metaOrg}>{selectedLeader.organisation}</span>
                {selectedLeader.publicationDate ? (
                  <>
                    <span className={styles.metaPipe}>|</span>
                    <time>{selectedLeader.publicationDate}</time>
                  </>
                ) : null}
              </div>

              <p className={styles.modalExcerpt}>{selectedLeader.excerpt}</p>

              <div className={styles.modalNotice}>
                Archival Notice: Full historical biography and verified archival portrait for{' '}
                <strong>{selectedLeader.name}</strong> will appear here once supplied in the official
                union records.
              </div>
            </div>
          ) : null}
        </Modal>
      </div>
    </main>
  );
}

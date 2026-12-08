'use client';

import { useMemo, useState } from 'react';
import { Button, Modal } from 'antd';
import { OFFICE_BEARERS_DATA } from '@/data/office-bearers.data';
import type { OfficeBearer, OfficeBearerCategory } from '@/types/member.types';
import { OfficeBearersPageHeader } from './OfficeBearersPageHeader';
import { LeadershipOverview } from './LeadershipOverview';
import { FeaturedOfficeBearers } from './FeaturedOfficeBearers';
import { OfficeBearerSearch } from './OfficeBearerSearch';
import { OfficeBearerFilters } from './OfficeBearerFilters';
import { OfficeBearerGrid } from './OfficeBearerGrid';
import styles from './OfficeBearersPage.module.css';

export function OfficeBearersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | OfficeBearerCategory>('All');
  const [selectedMember, setSelectedMember] = useState<OfficeBearer | null>(null);

  const principals = useMemo(
    () => OFFICE_BEARERS_DATA.filter((m) => m.isPrincipal),
    [],
  );

  const filteredDirectory = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return OFFICE_BEARERS_DATA.filter((member) => {
      if (activeCategory !== 'All' && member.category !== activeCategory) {
        return false;
      }

      if (q) {
        return (
          member.name.toLowerCase().includes(q) ||
          member.designation.toLowerCase().includes(q) ||
          (member.unitOrCommittee?.toLowerCase().includes(q) ?? false)
        );
      }

      return true;
    });
  }, [searchQuery, activeCategory]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
  };

  return (
    <main className={styles.pageWrapper}>
      <div className={styles.container}>
        <OfficeBearersPageHeader />

        <LeadershipOverview />

        <FeaturedOfficeBearers principals={principals} onViewDetails={setSelectedMember} />

        <section aria-labelledby="office-bearers-directory-heading">
          <div className={styles.sectionHeader}>
            <h2 id="office-bearers-directory-heading" className={styles.sectionHeading}>
              Office Bearers Directory
            </h2>
            <span className={styles.sectionAccent} aria-hidden="true" />
          </div>

          <div className={styles.controlsRow}>
            <OfficeBearerSearch value={searchQuery} onChange={setSearchQuery} />
            <OfficeBearerFilters activeCategory={activeCategory} onChange={setActiveCategory} />
          </div>

          <OfficeBearerGrid
            members={filteredDirectory}
            onViewDetails={setSelectedMember}
            onResetFilters={handleResetFilters}
          />
        </section>

        <Modal
          open={Boolean(selectedMember)}
          onCancel={() => setSelectedMember(null)}
          title={selectedMember ? selectedMember.designation : 'Office Bearer Details'}
          footer={[
            <Button key="close" onClick={() => setSelectedMember(null)}>
              Close
            </Button>,
          ]}
        >
          {selectedMember ? (
            <div>
              <span className={styles.cardDesignation}>{selectedMember.designation}</span>
              <h3 className={styles.featuredName}>{selectedMember.name}</h3>
              {selectedMember.unitOrCommittee ? (
                <p className={styles.unitText}>{selectedMember.unitOrCommittee}</p>
              ) : null}

              {selectedMember.isPlaceholder ? (
                <div className={styles.modalNotice}>
                  Directory Placeholder: Official office bearer name, portrait photograph, and
                  committee details will be displayed here once verified records are supplied.
                </div>
              ) : null}
            </div>
          ) : null}
        </Modal>
      </div>
    </main>
  );
}

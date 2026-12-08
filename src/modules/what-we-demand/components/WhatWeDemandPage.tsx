import { DEMAND_GROUPS } from '@/data/what-we-demand.data';
import { DemandIntroduction } from './DemandIntroduction';
import { FeaturedDemandStatement } from './FeaturedDemandStatement';
import { DemandAgendaSection } from './DemandAgendaSection';
import { PriorityIndicators } from './PriorityIndicators';
import styles from './WhatWeDemandPage.module.css';

export function WhatWeDemandPage() {
  return (
    <main className={styles.pageWrapper}>
      <DemandIntroduction />
      <FeaturedDemandStatement />

      {DEMAND_GROUPS.map((group, index) => (
        <DemandAgendaSection key={group.id} group={group} reverseMedia={index % 2 === 1} />
      ))}

      <PriorityIndicators />
    </main>
  );
}

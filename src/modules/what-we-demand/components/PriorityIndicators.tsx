import {
  AuditOutlined,
  BankOutlined,
  EnvironmentOutlined,
  RiseOutlined,
} from '@ant-design/icons';
import { PRIORITY_THEMES, type PriorityThemeItem } from '@/data/what-we-demand.data';
import styles from './WhatWeDemandPage.module.css';

function PriorityIcon({ iconKey }: { iconKey: PriorityThemeItem['iconKey'] }) {
  switch (iconKey) {
    case 'ownership':
      return <BankOutlined aria-hidden="true" />;
    case 'access':
      return <EnvironmentOutlined aria-hidden="true" />;
    case 'strength':
      return <RiseOutlined aria-hidden="true" />;
    case 'investment':
      return <AuditOutlined aria-hidden="true" />;
  }
}

export function PriorityIndicators() {
  return (
    <section className={styles.prioritySection} aria-labelledby="priorities-heading">
      <div className={styles.container}>
        <div className={styles.priorityHeader}>
          <h2 id="priorities-heading" className={styles.priorityHeading}>
            Our Priorities for Stronger Banking
          </h2>
          <span className={styles.agendaAccent} aria-hidden="true" />
        </div>

        <div className={styles.priorityGrid}>
          {PRIORITY_THEMES.map((theme) => (
            <div key={theme.id} className={styles.priorityItem}>
              <span className={styles.priorityIcon}>
                <PriorityIcon iconKey={theme.iconKey} />
              </span>
              <div>
                <h3 className={styles.priorityTitle}>{theme.title}</h3>
                <p className={styles.prioritySubtitle}>{theme.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import {
  AuditOutlined,
  CrownOutlined,
  SolutionOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import {
  LEADERSHIP_OVERVIEW_ITEMS,
  type LeadershipOverviewItem,
} from '@/data/office-bearers.data';
import styles from './OfficeBearersPage.module.css';

function OverviewIcon({ iconKey }: { iconKey: LeadershipOverviewItem['iconKey'] }) {
  switch (iconKey) {
    case 'principal':
      return <CrownOutlined aria-hidden="true" />;
    case 'executive':
      return <TeamOutlined aria-hidden="true" />;
    case 'secretariat':
      return <SolutionOutlined aria-hidden="true" />;
    case 'finance':
      return <AuditOutlined aria-hidden="true" />;
  }
}

export function LeadershipOverview() {
  return (
    <section aria-label="Leadership Structure Overview">
      <div className={styles.overviewGrid}>
        {LEADERSHIP_OVERVIEW_ITEMS.map((item) => (
          <div key={item.id} className={styles.overviewCard}>
            <span className={styles.overviewIcon}>
              <OverviewIcon iconKey={item.iconKey} />
            </span>
            <div>
              <h2 className={styles.overviewTitle}>{item.title}</h2>
              <p className={styles.overviewSubtitle}>{item.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

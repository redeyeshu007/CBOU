import {
  AuditOutlined,
  BankOutlined,
  FlagOutlined,
  SafetyCertificateOutlined,
  SolutionOutlined,
  TrophyOutlined,
} from '@ant-design/icons';
import type { AchievementCardItem } from '@/data/achievements.data';
import styles from './AchievementsPage.module.css';

function CardIcon({ iconKey }: { iconKey: AchievementCardItem['iconKey'] }) {
  switch (iconKey) {
    case 'formation':
      return <FlagOutlined aria-hidden="true" />;
    case 'award':
      return <AuditOutlined aria-hidden="true" />;
    case 'strike':
      return <TrophyOutlined aria-hidden="true" />;
    case 'bipartite':
      return <SolutionOutlined aria-hidden="true" />;
    case 'nationalisation':
      return <BankOutlined aria-hidden="true" />;
    case 'welfare':
      return <SafetyCertificateOutlined aria-hidden="true" />;
  }
}

interface AchievementCardsProps {
  items: AchievementCardItem[];
}

export function AchievementCards({ items }: AchievementCardsProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="achievement-cards-heading">
      <div className={styles.sectionHeader}>
        <h2 id="achievement-cards-heading" className={styles.sectionHeading}>
          Key Achievement Highlights
        </h2>
        <span className={styles.sectionAccent} aria-hidden="true" />
      </div>

      <div className={styles.cardsGrid}>
        {items.map((item) => (
          <article key={item.id} className={styles.highlightCard}>
            <div className={styles.cardTopRow}>
              <span className={styles.cardYearBadge}>{item.year}</span>
              <span className={styles.cardIconBox}>
                <CardIcon iconKey={item.iconKey} />
              </span>
            </div>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={styles.cardDesc}>{item.description}</p>
            <span className={styles.cardAttribution}>{item.attribution}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

import {
  BankOutlined,
  HeartOutlined,
  SafetyCertificateOutlined,
  SolutionOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { UNION_CORE_VALUES, type CoreValueItem } from '@/data/about-union.data';
import styles from './AboutUnionPage.module.css';

function ValueIcon({ iconKey }: { iconKey: CoreValueItem['iconKey'] }) {
  switch (iconKey) {
    case 'unity':
      return <TeamOutlined aria-hidden="true" />;
    case 'welfare':
      return <HeartOutlined aria-hidden="true" />;
    case 'dignity':
      return <SafetyCertificateOutlined aria-hidden="true" />;
    case 'representation':
      return <SolutionOutlined aria-hidden="true" />;
    case 'strength':
      return <BankOutlined aria-hidden="true" />;
  }
}

export function UnionCoreValues() {
  return (
    <section aria-labelledby="core-values-heading">
      <div className={styles.sectionHeader}>
        <h2 id="core-values-heading" className={styles.sectionHeading}>
          Our Core Values
        </h2>
        <span className={styles.sectionAccent} aria-hidden="true" />
      </div>

      <div className={styles.valuesGrid}>
        {UNION_CORE_VALUES.map((value) => (
          <article key={value.id} className={styles.valueCard}>
            <div className={styles.valueIconBox}>
              <ValueIcon iconKey={value.iconKey} />
            </div>
            <h3 className={styles.valueTitle}>{value.title}</h3>
            <p className={styles.valueDesc}>{value.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

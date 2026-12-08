import {
  BankOutlined,
  RiseOutlined,
  SafetyCertificateOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { STRUGGLE_HIGHLIGHTS, type StruggleThemeHighlight } from '@/data/our-struggles.data';
import styles from './OurStrugglesPage.module.css';

function HighlightIcon({ iconKey }: { iconKey: StruggleThemeHighlight['iconKey'] }) {
  switch (iconKey) {
    case 'wages':
      return <RiseOutlined aria-hidden="true" />;
    case 'psb':
      return <BankOutlined aria-hidden="true" />;
    case 'privatisation':
      return <SafetyCertificateOutlined aria-hidden="true" />;
    case 'rights':
      return <TeamOutlined aria-hidden="true" />;
  }
}

export function StruggleHighlights() {
  return (
    <section className={styles.highlightsBand} aria-labelledby="struggle-highlights-heading">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 id="struggle-highlights-heading" className={styles.sectionHeading}>
            Core Themes of Our Struggles
          </h2>
          <span className={styles.sectionAccent} aria-hidden="true" />
        </div>

        <div className={styles.highlightsGrid}>
          {STRUGGLE_HIGHLIGHTS.map((item) => (
            <article key={item.id} className={styles.highlightItem}>
              <div className={styles.highlightIcon}>
                <HighlightIcon iconKey={item.iconKey} />
              </div>
              <h3 className={styles.highlightTitle}>{item.title}</h3>
              <p className={styles.highlightDesc}>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

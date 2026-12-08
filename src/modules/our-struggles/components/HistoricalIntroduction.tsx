import { HISTORICAL_INTRO_DATA, STRUGGLES_PAGE_INTRO } from '@/data/our-struggles.data';
import styles from './OurStrugglesPage.module.css';

export function HistoricalIntroduction() {
  return (
    <>
      <header className={styles.introBand}>
        <div className={styles.container}>
          <div className={styles.introHeader}>
            <div className={styles.introTextWrap}>
              <span className={styles.eyebrow}>{STRUGGLES_PAGE_INTRO.eyebrow}</span>
              <h1 className={styles.pageTitle}>{STRUGGLES_PAGE_INTRO.title}</h1>
              <p className={styles.pageDescription}>{STRUGGLES_PAGE_INTRO.description}</p>
            </div>

            <span className={styles.accentBar} aria-hidden="true" />
          </div>
        </div>
      </header>

      <section className={styles.historyIntroBand} aria-labelledby="historical-intro-heading">
        <div className={styles.container}>
          <h2 id="historical-intro-heading" className={styles.historyIntroHeading}>
            {HISTORICAL_INTRO_DATA.heading}
          </h2>

          <div className={styles.historyIntroGrid}>
            {HISTORICAL_INTRO_DATA.paragraphs.map((item) => (
              <div key={item.id} className={styles.historyIntroBlock}>
                <strong className={styles.historyLead}>{item.lead}</strong>
                <p className={styles.historyText}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

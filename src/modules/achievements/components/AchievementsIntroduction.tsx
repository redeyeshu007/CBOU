import { ACHIEVEMENTS_INTRODUCTION } from '@/data/achievements.data';
import styles from './AchievementsPage.module.css';

export function AchievementsIntroduction() {
  return (
    <section className={styles.introBox} aria-labelledby="achievements-intro-heading">
      <h2 id="achievements-intro-heading" className={styles.introHeading}>
        {ACHIEVEMENTS_INTRODUCTION.heading}
      </h2>
      {ACHIEVEMENTS_INTRODUCTION.paragraphs.map((paragraph, index) => (
        <p key={index} className={styles.introParagraph}>
          {paragraph}
        </p>
      ))}
    </section>
  );
}

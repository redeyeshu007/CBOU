import Image from 'next/image';
import { ABOUT_INTRODUCTION } from '@/data/about-union.data';
import styles from './AboutUnionPage.module.css';

export function AboutIntroduction() {
  return (
    <section aria-labelledby="about-intro-heading">
      <div className={styles.introGrid}>
        <div>
          <h2 id="about-intro-heading" className={styles.introHeading}>
            {ABOUT_INTRODUCTION.heading}
          </h2>
          {ABOUT_INTRODUCTION.paragraphs.map((paragraph, index) => (
            <p key={index} className={styles.introParagraph}>
              {paragraph}
            </p>
          ))}
        </div>

        <div className={styles.introImageWrap}>
          <Image
            src={ABOUT_INTRODUCTION.imageSrc}
            alt={ABOUT_INTRODUCTION.imageAlt}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 45vw, 380px"
            className={styles.coverImage}
          />
        </div>
      </div>
    </section>
  );
}

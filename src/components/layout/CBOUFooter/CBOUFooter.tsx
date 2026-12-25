import { FooterFoundersCarousel } from './FooterFoundersCarousel';
import { FooterIdentity } from './FooterIdentity';
import { FooterNavigation } from './FooterNavigation';
import { FooterLegalBar } from './FooterLegalBar';
import styles from './CBOUFooter.module.css';

export function CBOUFooter() {
  return (
    <footer className={styles.footer} aria-label="Canara Bank Employees' Union Footer">
      <FooterFoundersCarousel />
      <div className={styles.container}>
        <FooterIdentity />
        <FooterNavigation />
      </div>
      <FooterLegalBar />
    </footer>
  );
}

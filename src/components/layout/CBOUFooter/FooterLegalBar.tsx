import Link from 'next/link';
import { ROUTES } from '@/constants/routes.constants';
import { BackToTopButton } from './BackToTopButton';
import styles from './CBOUFooter.module.css';

export function FooterLegalBar() {
  const currentYear = new Date().getFullYear();

  return (
    <div className={styles.legalBar}>
      <div className={styles.legalInner}>
        <p className={styles.copyright}>
          &copy; {currentYear} Canara Bank Employees&apos; Union. All Rights Reserved.
        </p>

        <div className={styles.legalRight}>
          <Link href={ROUTES.PRIVACY_POLICY} className={styles.legalLink}>
            Privacy Policy
          </Link>
          <BackToTopButton />
        </div>
      </div>
    </div>
  );
}

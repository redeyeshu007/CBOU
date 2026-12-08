import Image from 'next/image';
import { FOOTER_IDENTITY } from '@/constants/footer.constants';
import styles from './CBOUFooter.module.css';

export function FooterIdentity() {
  return (
    <div className={styles.identitySection}>
      <div className={styles.identityGrid}>
        <div className={styles.identityLeft}>
          <Image
            src={FOOTER_IDENTITY.logoSrc}
            alt={FOOTER_IDENTITY.logoAlt}
            width={96}
            height={96}
            unoptimized
            className={styles.logoImage}
          />
          <div className={styles.identityText}>
            <div className={styles.orgTitleRow}>
              <h2 className={styles.orgName}>{FOOTER_IDENTITY.organizationName}</h2>
              <span className={styles.regd}>{FOOTER_IDENTITY.registration}</span>
            </div>
            <p className={styles.orgDescription}>{FOOTER_IDENTITY.description}</p>
          </div>
        </div>

        <div className={styles.identityRight}>
          <p className={styles.identityStatement}>{FOOTER_IDENTITY.statementTitle}</p>
          <p className={styles.identitySubline}>{FOOTER_IDENTITY.statementSubtitle}</p>
        </div>
      </div>
    </div>
  );
}

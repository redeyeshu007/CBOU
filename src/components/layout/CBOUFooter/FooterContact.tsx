import Link from 'next/link';
import { ArrowRightOutlined, EnvironmentOutlined, MailOutlined } from '@ant-design/icons';
import { FOOTER_CONTACT } from '@/constants/footer.constants';
import styles from './CBOUFooter.module.css';

export function FooterContact() {
  return (
    <div className={styles.contactSection}>
      <div className={styles.contactWrapper}>
        <div className={styles.contactDetails}>
          <h3 className={styles.contactHeading}>{FOOTER_CONTACT.heading}</h3>
          <address className={styles.contactItems}>
            <span className={styles.contactItem}>
              <MailOutlined className={styles.contactIcon} aria-hidden="true" />
              <span>{FOOTER_CONTACT.emailPlaceholder}</span>
            </span>
            <span className={styles.contactItem}>
              <EnvironmentOutlined className={styles.contactIcon} aria-hidden="true" />
              <span>{FOOTER_CONTACT.addressPlaceholder}</span>
            </span>
          </address>
        </div>

        <Link href={FOOTER_CONTACT.ctaHref} className={styles.contactCta}>
          <span>{FOOTER_CONTACT.ctaLabel}</span>
          <ArrowRightOutlined aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

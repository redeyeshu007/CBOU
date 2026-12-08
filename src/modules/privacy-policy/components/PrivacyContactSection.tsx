import { MailOutlined } from '@ant-design/icons';
import { PRIVACY_CONTACT_PANEL } from '@/data/privacy-policy.data';
import styles from './PrivacyPolicyPage.module.css';

export function PrivacyContactSection() {
  return (
    <section className={styles.contactPanel} aria-labelledby="privacy-contact-heading">
      <h2 id="privacy-contact-heading" className={styles.contactHeading}>
        {PRIVACY_CONTACT_PANEL.heading}
      </h2>
      <p className={styles.contactDesc}>{PRIVACY_CONTACT_PANEL.description}</p>
      <div className={styles.contactPending}>
        <MailOutlined aria-hidden="true" />
        <span>{PRIVACY_CONTACT_PANEL.pendingNotice}</span>
      </div>
    </section>
  );
}

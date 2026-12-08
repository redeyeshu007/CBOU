import { FileTextOutlined, SafetyCertificateOutlined } from '@ant-design/icons';
import { PRIVACY_POLICY_HEADER } from '@/data/privacy-policy.data';
import styles from './PrivacyPolicyPage.module.css';

export function PrivacyPolicyHeader() {
  return (
    <header className={styles.pageHeader}>
      <div className={styles.headerTopRow}>
        <span className={styles.shieldIconBox} aria-hidden="true">
          <SafetyCertificateOutlined />
        </span>
        <h1 className={styles.pageTitle}>{PRIVACY_POLICY_HEADER.title}</h1>
      </div>

      <p className={styles.pageDescription}>{PRIVACY_POLICY_HEADER.description}</p>

      <div className={styles.statusBadge}>
        <FileTextOutlined style={{ color: '#9F131B' }} aria-hidden="true" />
        <span>{PRIVACY_POLICY_HEADER.statusLabel}</span>
      </div>

      <span className={styles.accentBar} aria-hidden="true" />
    </header>
  );
}

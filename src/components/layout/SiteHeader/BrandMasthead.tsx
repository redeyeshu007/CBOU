import { UNION_IDENTITY } from '@/constants/navigation.constants';
import { UnionLogo } from './UnionLogo';
import { UnionBanner } from './UnionBanner';
import styles from './BrandMasthead.module.css';

export function BrandMasthead() {
  return (
    <div className={styles.masthead}>
      <div className={styles.inner}>
        <div className={styles.identityGroup}>
          <UnionLogo />
          <div className={styles.titleBlock}>
            <p className={styles.orgName}>{UNION_IDENTITY.name}</p>
            <span className={styles.regd}>{UNION_IDENTITY.registration}</span>
          </div>
        </div>
        <UnionBanner />
      </div>
    </div>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes.constants';
import { UNION_IDENTITY } from '@/constants/navigation.constants';
import styles from './BrandMasthead.module.css';

export function UnionLogo() {
  return (
    <Link href={ROUTES.HOME} className={styles.logoLink} aria-label={UNION_IDENTITY.name}>
      <Image
        src={UNION_IDENTITY.logoSrc}
        alt={UNION_IDENTITY.logoAlt}
        width={112}
        height={112}
        priority
        unoptimized
        className={styles.logoImage}
      />
    </Link>
  );
}

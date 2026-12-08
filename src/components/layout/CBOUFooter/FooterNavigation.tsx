import Link from 'next/link';
import { FOOTER_NAV_COLUMNS } from '@/constants/footer.constants';
import styles from './CBOUFooter.module.css';

export function FooterNavigation() {
  return (
    <div className={styles.navSection}>
      <nav aria-label="Footer Navigation" className={styles.navGrid}>
        {FOOTER_NAV_COLUMNS.map((column) => (
          <div key={column.id}>
            <h3 className={styles.navColHeading}>{column.title}</h3>
            <ul className={styles.navList}>
              {column.links.map((link) => (
                <li key={`${column.id}-${link.label}`}>
                  <Link href={link.href} className={styles.navLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  );
}

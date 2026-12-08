import { NewsTicker } from './NewsTicker';
import { BrandMasthead } from './BrandMasthead';
import { MainNavigation } from './MainNavigation';
import styles from './SiteHeader.module.css';

export function SiteHeader() {
  return (
    <header className={styles.siteHeader}>
      <NewsTicker />
      <BrandMasthead />
      <MainNavigation />
    </header>
  );
}

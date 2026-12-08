import { POLICY_CATEGORIES } from '@/data/what-we-oppose.data';
import { WhatWeOpposeHero } from './WhatWeOpposeHero';
import { PolicyCategoryGroup } from './PolicyCategoryGroup';
import { ProtectingPublicBanking } from './ProtectingPublicBanking';
import styles from './WhatWeOpposePage.module.css';

export function WhatWeOpposePage() {
  return (
    <main className={styles.pageWrapper}>
      <div className={styles.container}>
        <WhatWeOpposeHero />

        {POLICY_CATEGORIES.map((category) => (
          <PolicyCategoryGroup key={category.id} category={category} />
        ))}

        <ProtectingPublicBanking />
      </div>
    </main>
  );
}

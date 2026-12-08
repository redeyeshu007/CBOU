import type { PolicyCategory } from '@/data/what-we-oppose.data';
import { PolicyPositionCard } from './PolicyPositionCard';
import styles from './WhatWeOpposePage.module.css';

interface PolicyCategoryGroupProps {
  category: PolicyCategory;
}

export function PolicyCategoryGroup({ category }: PolicyCategoryGroupProps) {
  const count = category.positions.length;
  const gridClassName =
    count === 1
      ? `${styles.cardsGrid} ${styles.cardsGridSingle}`
      : count === 2
        ? `${styles.cardsGrid} ${styles.cardsGridTwo}`
        : styles.cardsGrid;

  return (
    <section className={styles.categorySection} aria-labelledby={`cat-${category.id}`}>
      <div className={styles.categoryHeader}>
        <span className={styles.categoryCode}>{category.code}</span>
        <h2 id={`cat-${category.id}`} className={styles.categoryTitle}>
          {category.title}
        </h2>
        <span className={styles.categoryAccent} aria-hidden="true" />
      </div>

      <div className={gridClassName}>
        {category.positions.map((position) => (
          <PolicyPositionCard key={position.id} position={position} />
        ))}
      </div>
    </section>
  );
}

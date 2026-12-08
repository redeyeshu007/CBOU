import Image from 'next/image';
import type { DemandGroup } from '@/data/what-we-demand.data';
import styles from './WhatWeDemandPage.module.css';

interface DemandAgendaSectionProps {
  group: DemandGroup;
  reverseMedia?: boolean;
}

export function DemandAgendaSection({ group, reverseMedia = false }: DemandAgendaSectionProps) {
  const bandClass = group.surface === 'muted' ? styles.agendaBandMuted : styles.agendaBandWhite;

  const listBlock = (
    <div>
      <div className={styles.agendaHeader}>
        <span className={styles.agendaCode}>{group.code}</span>
        <h2 id={`demand-group-${group.id}`} className={styles.agendaTitle}>
          {group.title}
        </h2>
        <span className={styles.agendaAccent} aria-hidden="true" />
      </div>

      <ol className={styles.demandsList}>
        {group.demands.map((demand) => (
          <li key={demand.id} className={styles.demandRow}>
            <span className={styles.demandNumber}>{demand.number}</span>
            <div className={styles.demandBody}>
              <h3 className={styles.demandTitle}>{demand.title}</h3>
              <p className={styles.demandDescription}>{demand.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );

  const mediaBlock = (
    <figure className={styles.agendaFigure}>
      <div className={styles.agendaImageWrap}>
        <Image
          src={group.imageSrc}
          alt={group.imageAlt}
          fill
          sizes="(max-width: 1199px) 100vw, 420px"
          className={styles.agendaImage}
        />
      </div>
      <figcaption className={styles.agendaCaption}>{group.imageCaption}</figcaption>
    </figure>
  );

  return (
    <section className={bandClass} aria-labelledby={`demand-group-${group.id}`}>
      <div className={styles.container}>
        <div
          className={
            reverseMedia ? `${styles.agendaGrid} ${styles.agendaGridReversed}` : styles.agendaGrid
          }
        >
          {reverseMedia ? (
            <>
              {mediaBlock}
              {listBlock}
            </>
          ) : (
            <>
              {listBlock}
              {mediaBlock}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

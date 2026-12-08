import {
  ApartmentOutlined,
  AuditOutlined,
  BankOutlined,
  BranchesOutlined,
  BuildOutlined,
  FundProjectionScreenOutlined,
  GlobalOutlined,
  SafetyCertificateOutlined,
  StopOutlined,
} from '@ant-design/icons';
import type { PolicyPosition } from '@/data/what-we-oppose.data';
import styles from './WhatWeOpposePage.module.css';

function PositionIcon({ iconKey }: { iconKey: PolicyPosition['iconKey'] }) {
  switch (iconKey) {
    case 'privatisation':
      return <BankOutlined aria-hidden="true" />;
    case 'equity':
      return <SafetyCertificateOutlined aria-hidden="true" />;
    case 'consolidation':
      return <ApartmentOutlined aria-hidden="true" />;
    case 'merger':
      return <BranchesOutlined aria-hidden="true" />;
    case 'closure':
      return <StopOutlined aria-hidden="true" />;
    case 'regulation':
      return <AuditOutlined aria-hidden="true" />;
    case 'foreign':
      return <GlobalOutlined aria-hidden="true" />;
    case 'corporate':
      return <BuildOutlined aria-hidden="true" />;
    case 'credit':
      return <FundProjectionScreenOutlined aria-hidden="true" />;
  }
}

interface PolicyPositionCardProps {
  position: PolicyPosition;
}

export function PolicyPositionCard({ position }: PolicyPositionCardProps) {
  return (
    <article className={styles.policyCard}>
      <div className={styles.cardTopRow}>
        <span className={styles.cardNumber}>{position.number}</span>
        <div className={styles.cardRightMeta}>
          <span className={styles.cardCategoryTag}>{position.categoryLabel}</span>
          <span className={styles.cardIconBox}>
            <PositionIcon iconKey={position.iconKey} />
          </span>
        </div>
      </div>

      <h3 className={styles.cardTitle}>{position.title}</h3>
      <p className={styles.cardExplanation}>{position.explanation}</p>
    </article>
  );
}

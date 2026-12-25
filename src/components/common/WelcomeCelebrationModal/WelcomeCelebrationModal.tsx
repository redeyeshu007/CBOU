'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { Modal } from 'antd';
import { CloseOutlined, StarFilled } from '@ant-design/icons';
import styles from './WelcomeCelebrationModal.module.css';

const PRELOADER_SETTLE_DELAY_MS = 1400;
const AUTO_CLOSE_SECONDS = 5;

export function WelcomeCelebrationModal() {
  const [open, setOpen] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(AUTO_CLOSE_SECONDS);

  useEffect(() => {
    const openTimer = window.setTimeout(() => {
      setOpen(true);
    }, PRELOADER_SETTLE_DELAY_MS);

    return () => window.clearTimeout(openTimer);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    setSecondsLeft(AUTO_CLOSE_SECONDS);

    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          setOpen(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [open]);

  return (
    <Modal
      open={open}
      onCancel={() => setOpen(false)}
      footer={null}
      closable={false}
      centered
      width={500}
      wrapClassName={styles.modalWrap}
    >
      <div className={styles.bannerTop}>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={() => setOpen(false)}
          aria-label="Close welcome popup"
        >
          <CloseOutlined aria-hidden="true" />
        </button>

        <Image
          src="/images/cbou-logo.png"
          alt="Canara Bank Employees' Union (CBOU) Logo"
          width={84}
          height={84}
          unoptimized
          className={styles.logo}
        />

        <span className={styles.celebrationPill}>
          <StarFilled style={{ fontSize: 11 }} aria-hidden="true" />
          <span>7th Conference &amp; Celebration</span>
        </span>

        <h2 className={styles.title}>
          Welcome to Canara Bank Employees&apos; Union
        </h2>
      </div>

      <div className={styles.body}>
        <p className={styles.message}>
          Celebrating our shared legacy of unity, collective strength, and dedicated service to
          bank employees across the nation.
        </p>

        <p className={styles.motto}>Unity • Solidarity • Strength</p>

        <div className={styles.footerRow}>
          <span className={styles.countdownText}>
            Auto-closing in {secondsLeft}s
          </span>
          <button
            type="button"
            className={styles.dismissBtn}
            onClick={() => setOpen(false)}
          >
            Continue to Website
          </button>
        </div>
      </div>
    </Modal>
  );
}

'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Drawer } from 'antd';
import { CloseOutlined, DownOutlined, UpOutlined } from '@ant-design/icons';
import { MAIN_NAVIGATION_ITEMS, UNION_IDENTITY } from '@/constants/navigation.constants';
import styles from './MainNavigation.module.css';

interface MobileNavigationDrawerProps {
  open: boolean;
  pathname: string;
  onClose: () => void;
}

export function MobileNavigationDrawer({ open, pathname, onClose }: MobileNavigationDrawerProps) {
  const [expandedKey, setExpandedKey] = useState<string | null>(null);

  const toggleGroup = (key: string) => {
    setExpandedKey((prev) => (prev === key ? null : key));
  };

  return (
    <Drawer
      title={UNION_IDENTITY.name}
      placement="left"
      open={open}
      onClose={onClose}
      closeIcon={<CloseOutlined aria-label="Close navigation menu" />}
      width={300}
      styles={{
        header: {
          backgroundColor: '#9F131B',
          color: '#FFFFFF',
          borderBottom: 'none',
        },
        body: {
          padding: '8px 16px 24px',
        },
      }}
    >
      <nav aria-label="Mobile Navigation" className={styles.drawerList}>
        {MAIN_NAVIGATION_ITEMS.map((item) => {
          const hasChildren = Boolean(item.children && item.children.length > 0);
          const isGroupOpen = expandedKey === item.key;
          const isActive =
            pathname === item.href || Boolean(item.children?.some((c) => c.href === pathname));

          if (!hasChildren) {
            return (
              <div key={item.key} className={styles.drawerRow}>
                <Link
                  href={item.href ?? '#'}
                  className={
                    isActive ? `${styles.drawerLink} ${styles.drawerLinkActive}` : styles.drawerLink
                  }
                  onClick={onClose}
                >
                  {item.label}
                </Link>
              </div>
            );
          }

          return (
            <div key={item.key} className={styles.drawerRow}>
              <button
                type="button"
                className={
                  isActive
                    ? `${styles.drawerGroupTrigger} ${styles.drawerGroupTriggerActive}`
                    : styles.drawerGroupTrigger
                }
                aria-expanded={isGroupOpen}
                onClick={() => toggleGroup(item.key)}
              >
                <span>{item.label}</span>
                {isGroupOpen ? (
                  <UpOutlined style={{ fontSize: 11 }} aria-hidden="true" />
                ) : (
                  <DownOutlined style={{ fontSize: 11 }} aria-hidden="true" />
                )}
              </button>

              {isGroupOpen && item.children ? (
                <ul className={styles.drawerSubList}>
                  {item.children.map((child) => {
                    const isChildActive = pathname === child.href;
                    return (
                      <li key={child.key}>
                        <Link
                          href={child.href ?? '#'}
                          className={
                            isChildActive
                              ? `${styles.drawerSubLink} ${styles.drawerSubLinkActive}`
                              : styles.drawerSubLink
                          }
                          onClick={onClose}
                        >
                          {child.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </div>
          );
        })}
      </nav>
    </Drawer>
  );
}

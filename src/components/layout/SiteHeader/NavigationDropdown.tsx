'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { DownOutlined, RightOutlined } from '@ant-design/icons';
import type { NavItem } from '@/types/navigation.types';
import styles from './MainNavigation.module.css';

interface NavigationDropdownProps {
  item: NavItem;
  pathname: string;
}

export function NavigationDropdown({ item, pathname }: NavigationDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLLIElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isActive =
    pathname === item.href || Boolean(item.children?.some((child) => child.href === pathname));

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleMouseEnter = () => {
    clearCloseTimer();
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setIsOpen(false);
    }, 90);
  };

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleOutsidePointer = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsidePointer);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsidePointer);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const itemClassName = [
    styles.navItem,
    isActive ? styles.navItemActive : '',
    isOpen ? styles.navItemOpen : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <li
      ref={containerRef}
      className={itemClassName}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        type="button"
        className={styles.navTrigger}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        onClick={() => setIsOpen((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setIsOpen(true);
          }
        }}
      >
        <span>{item.label}</span>
        <DownOutlined className={styles.chevron} aria-hidden="true" />
      </button>

      {item.children ? (
        <div
          className={
            isOpen ? `${styles.dropdownPanel} ${styles.dropdownPanelOpen}` : styles.dropdownPanel
          }
          role="menu"
          aria-label={item.label}
          aria-hidden={!isOpen}
        >
          <div className={styles.dropdownHeader}>{item.label}</div>
          <ul className={styles.dropdownList}>
            {item.children.map((child) => {
              const isChildActive = pathname === child.href;
              return (
                <li key={child.key} role="none" className={styles.dropdownRow}>
                  <Link
                    href={child.href ?? '#'}
                    role="menuitem"
                    tabIndex={isOpen ? 0 : -1}
                    className={
                      isChildActive
                        ? `${styles.dropdownLink} ${styles.dropdownLinkActive}`
                        : styles.dropdownLink
                    }
                    onClick={() => setIsOpen(false)}
                  >
                    <span className={styles.dropdownLinkInner}>
                      <span className={styles.dropdownDot} aria-hidden="true" />
                      <span>{child.label}</span>
                    </span>
                    <RightOutlined className={styles.dropdownArrow} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </li>
  );
}

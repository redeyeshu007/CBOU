'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { CloseOutlined, MenuOutlined, SearchOutlined } from '@ant-design/icons';
import { MAIN_NAVIGATION_ITEMS } from '@/constants/navigation.constants';
import { ROUTES } from '@/constants/routes.constants';
import { NavigationDropdown } from './NavigationDropdown';
import { MobileNavigationDrawer } from './MobileNavigationDrawer';
import styles from './MainNavigation.module.css';

export function MainNavigation() {
  const pathname = usePathname() ?? ROUTES.HOME;
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setDrawerOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      return;
    }
    setSearchOpen(false);
    router.push(`${ROUTES.CIRCULARS}?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <nav className={styles.navBar} aria-label="Main Navigation">
      <div className={styles.inner}>
        <button
          type="button"
          className={`${styles.iconButton} ${styles.mobileMenuButton}`}
          aria-label="Open navigation menu"
          aria-expanded={drawerOpen}
          onClick={() => setDrawerOpen(true)}
        >
          <MenuOutlined aria-hidden="true" />
        </button>

        <span className={styles.mobileBrandLabel}>MENU</span>

        <ul className={styles.desktopList}>
          {MAIN_NAVIGATION_ITEMS.map((item) => {
            if (item.children && item.children.length > 0) {
              return <NavigationDropdown key={item.key} item={item} pathname={pathname} />;
            }

            const isActive = pathname === item.href;
            return (
              <li
                key={item.key}
                className={isActive ? `${styles.navItem} ${styles.navItemActive}` : styles.navItem}
              >
                <Link href={item.href ?? ROUTES.HOME} className={styles.navLink}>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className={styles.actions}>
          <form className={styles.inlineSearchForm} role="search" onSubmit={handleSearchSubmit}>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              aria-label="Search circulars, news, or rules"
              className={styles.inlineSearchInput}
            />
            <button type="submit" className={styles.inlineSearchBtn} aria-label="Submit search">
              <SearchOutlined aria-hidden="true" />
            </button>
          </form>

          <button
            type="button"
            className={
              searchOpen
                ? `${styles.iconButton} ${styles.mobileSearchButton} ${styles.iconButtonActive}`
                : `${styles.iconButton} ${styles.mobileSearchButton}`
            }
            aria-label={searchOpen ? 'Close search bar' : 'Open search bar'}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((prev) => !prev)}
          >
            {searchOpen ? <CloseOutlined aria-hidden="true" /> : <SearchOutlined aria-hidden="true" />}
          </button>
        </div>
      </div>

      {searchOpen ? (
        <div
          className={styles.searchPanel}
          role="search"
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setSearchOpen(false);
            }
          }}
        >
          <div className={styles.searchPanelInner}>
            <form className={styles.searchForm} onSubmit={handleSearchSubmit}>
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search circulars, news, or rules..."
                aria-label="Search circulars, news, or rules"
                className={styles.searchInput}
              />
              <button type="submit" className={styles.searchSubmit}>
                Search
              </button>
            </form>
          </div>
        </div>
      ) : null}

      <MobileNavigationDrawer
        open={drawerOpen}
        pathname={pathname}
        onClose={() => setDrawerOpen(false)}
      />
    </nav>
  );
}

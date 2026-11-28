'use client';

import clsx from 'clsx';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import NavLink from '@/components/nav-link';
import { mainNavConfig } from '@/configs/main-nav.config';

import styles from './main-nav.module.css';

export const MainNav = () => {
  const [active, setActive] = useState(false);
  const pathname = usePathname();

  // Close the menu after navigation
  useEffect(() => {
    setActive(false);
  }, [pathname]);

  // Close the menu with Escape
  useEffect(() => {
    if (!active) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [active]);

  const navClasses = clsx(styles['main-nav'], {
    [styles['main-nav--active']]: active,
  });

  return (
    <nav className={navClasses} aria-label="Основная навигация">
      <button
        type="button"
        className={styles['main-nav__menu-button']}
        onClick={() => setActive((prev) => !prev)}
        aria-expanded={active}
        aria-controls="main-nav-list"
        aria-label={active ? 'Закрыть меню' : 'Открыть меню'}
      >
        <span className={styles['main-nav__menu-icon']} />
      </button>
      <div className={styles['main-nav__content']} id="main-nav-list">
        <ul className={styles['main-nav__list']}>
          {mainNavConfig.map(({ text, url }) => (
            <li key={url}>
              <NavLink href={url}>{text}</NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

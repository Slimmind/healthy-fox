'use client';

import { useCallback } from 'react';

import styles from './theme-toggle.module.css';

const STORAGE_KEY = 'theme';

export const ThemeToggle = () => {
  const toggle = useCallback(() => {
    const root = document.documentElement;
    const isDark = root.dataset.theme !== 'light';
    const next = isDark ? 'light' : 'dark';

    root.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // storage can be unavailable (private mode) — the theme still applies
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next === 'dark' ? '#0e1913' : '#f6eedd');
  }, []);

  return (
    <button
      type="button"
      className={styles['theme-toggle']}
      onClick={toggle}
      aria-label="Переключить тему"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M21 13.5A9 9 0 1 1 10.5 3a7 7 0 0 0 10.5 10.5z" />
      </svg>
    </button>
  );
};

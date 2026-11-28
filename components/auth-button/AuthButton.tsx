'use client';

import { useEffect, useRef, useState } from 'react';

import {
  useAuthIsLoading,
  useAuthUser,
  useIsAdmin,
  useOpenLoginModal,
  useSignOut,
} from '@/store/auth';

import styles from './auth-button.module.css';

export default function AuthButton() {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const user = useAuthUser();
  const isAdmin = useIsAdmin();
  const isLoading = useAuthIsLoading();
  const openLoginModal = useOpenLoginModal();
  const signOut = useSignOut();

  useEffect(() => {
    if (!isOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [isOpen]);

  if (isLoading) return null;

  const handleLogin = () => {
    setIsOpen(false);
    openLoginModal();
  };

  const handleSignOut = () => {
    setIsOpen(false);
    signOut();
  };

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <button
        type="button"
        className={styles.iconBtn}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Меню аккаунта"
        aria-expanded={isOpen}
        aria-haspopup="true"
      />

      {isOpen && (
        <div className={styles.dropdown} role="menu">
          {user ? (
            <>
              {isAdmin && <p className={styles.adminBadge}>Администратор</p>}
              <p className={styles.email}>{user.email}</p>
              <hr className={styles.divider} />
              <button
                type="button"
                className={styles.dropdownItem}
                role="menuitem"
                onClick={handleSignOut}
              >
                Выйти
              </button>
            </>
          ) : (
            <button
              type="button"
              className={styles.dropdownItem}
              role="menuitem"
              onClick={handleLogin}
            >
              Войти
            </button>
          )}
        </div>
      )}
    </div>
  );
}

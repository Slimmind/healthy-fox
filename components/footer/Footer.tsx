// 'use client';

import Image from 'next/image';

import logoImg from '@/assets/logo.png';

import styles from './footer.module.css';

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <span className={styles.footer__brand}>
        <Image
          className={styles.footer__logo}
          src={logoImg}
          alt=""
          width={18}
          height={22}
        />
        Healthy Fox
      </span>
      <small>{`_slimmind©${currentYear}`}</small>
    </footer>
  );
};

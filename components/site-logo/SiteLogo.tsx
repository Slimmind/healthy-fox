import Image from 'next/image';
import Link from 'next/link';

import logoImg from '@/assets/logo.png';

import styles from './site-logo.module.css';

export const SiteLogo = () => {
  return (
    <Link
      className={styles['site-logo']}
      href="/"
      aria-label="Healthy Fox — на главную"
    >
      <Image
        className={styles['site-logo__image']}
        src={logoImg}
        alt=""
        width={28}
        height={34}
        priority
      />
      <span className={styles['site-logo__text']}>Healthy Fox</span>
    </Link>
  );
};

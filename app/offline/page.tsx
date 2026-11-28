import type { Metadata } from 'next';
import Image from 'next/image';

import logoImg from '@/assets/logo.png';

import styles from './offline.module.css';

export const metadata: Metadata = {
  title: 'Нет соединения',
};

export default function Offline() {
  return (
    <div className={styles.page}>
      <Image src={logoImg} alt="" width={96} height={117} />
      <h1 className={styles.title}>Нет соединения</h1>
      <p className={styles.text}>
        Лисичка не нашла интернет. Проверьте подключение и обновите страницу.
        Уже открытые разделы доступны и без сети.
      </p>
    </div>
  );
}

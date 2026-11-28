'use client';

import { memo, useState } from 'react';

import { SwitcherConfigType } from '@/types/switcher';

import Button from '../button';

import styles from './switcher.module.css';

type SwitcherProps = {
  config: SwitcherConfigType;
};

export const Switcher = memo(({ config }: SwitcherProps) => {
  const [activeValue, setActiveValue] = useState<string | null>(null);
  const itemWidth = `${100 / config.length}%`;

  return (
    <ul className={styles.switcher}>
      {config.map((item) => (
        <li
          key={item.value}
          className={styles['switcher__item']}
          style={{ width: itemWidth }}
        >
          <Button
            mod={['wide', 'secondary']}
            aria-pressed={activeValue === item.value}
            onClick={() => {
              setActiveValue(item.value);
              item.switchHandler(item.value);
            }}
          >
            {item.text}
          </Button>
        </li>
      ))}
    </ul>
  );
});

Switcher.displayName = 'Switcher';

'use client';

import { useState } from 'react';

import styles from './plate-card.module.css';

const SEGMENTS = [
  {
    title: 'Овощи и фрукты',
    share: '50%',
    color: '#6fa46b',
    path: 'M120 16A104 104 0 0 0 120 224Z',
    note:
      'Любые овощи и фрукты, кроме картофеля. ' +
      'Чем разнообразнее цвета, тем лучше.',
  },
  {
    title: 'Белок',
    share: '25%',
    color: '#e87027',
    path: 'M120 120L120 16A104 104 0 0 1 224 120Z',
    note:
      'Рыба, птица, бобовые, орехи. Красное мясо реже, ' +
      'переработанное — как можно реже.',
  },
  {
    title: 'Цельные злаки',
    share: '25%',
    color: '#e3b04b',
    path: 'M120 120L224 120A104 104 0 0 1 120 224Z',
    note:
      'Цельнозерновой хлеб, бурый рис, гречка, овсянка. ' +
      'Белый хлеб и рис — в меньших порциях.',
  },
];

export const PlateCard = () => {
  const [selected, setSelected] = useState(0);

  return (
    <div className={styles.box}>
      <svg
        className={styles.svg}
        viewBox="0 0 240 240"
        role="img"
        aria-label={
          'Тарелка: половина овощи и фрукты, ' +
          'четверть белок, четверть злаки'
        }
      >
        <circle className={styles.rim} cx="120" cy="120" r="116" />
        {SEGMENTS.map((segment, i) => (
          <path
            key={segment.title}
            d={segment.path}
            fill={segment.color}
            className={selected === i ? styles.on : undefined}
            onClick={() => setSelected(i)}
          />
        ))}
      </svg>
      <div>
        <div className={styles.list}>
          {SEGMENTS.map((segment, i) => (
            <button
              key={segment.title}
              type="button"
              aria-pressed={selected === i}
              onClick={() => setSelected(i)}
            >
              <i style={{ background: segment.color }} />
              {segment.title}
              <em>{segment.share}</em>
            </button>
          ))}
        </div>
        <p className={styles.note} aria-live="polite">
          {SEGMENTS[selected].note}
        </p>
      </div>
    </div>
  );
};

'use client';

import { useState } from 'react';

import styles from './water-card.module.css';

const GOAL_ML = 2000;
const STEP_ML = 250;

export const WaterCard = () => {
  const [ml, setMl] = useState(1000);
  const isFull = ml >= GOAL_ML;

  return (
    <div className={styles.row}>
      <div className={styles.glass} aria-hidden="true">
        <div
          className={styles.fill}
          style={{ height: `${Math.round((ml / GOAL_ML) * 100)}%` }}
        />
      </div>
      <div>
        <div className={styles.num} aria-live="polite">
          {(ml / 1000).toFixed(1).replace('.', ',')} <small>из 2 л</small>
        </div>
        <button
          type="button"
          className={styles.chip}
          onClick={() => setMl(isFull ? 0 : ml + STEP_ML)}
        >
          {isFull ? 'Начать заново' : `Выпить ${STEP_ML} мл`}
        </button>
      </div>
    </div>
  );
};

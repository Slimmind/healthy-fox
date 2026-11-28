'use client';

import { FormEvent, useMemo, useState } from 'react';

import PageShell from '@/components/page-shell';
import { usePersistentState } from '@/hooks/use-persistent-state';
import { useToday } from '@/hooks/use-today';
import { createId, formatWeekday, shiftDateKey } from '@/utils/date';

import {
  GOAL_STEP_ML,
  initialWaterState,
  MAX_GOAL_ML,
  MAX_SERVING_ML,
  MIN_GOAL_ML,
  QUICK_SERVINGS_ML,
  WATER_STORAGE_KEY,
} from '../../water-tracker.constants';
import { WaterEntry, WaterState } from '../../water-tracker.types';

import styles from './water-tracker.module.css';

const formatLiters = (ml: number): string =>
  (ml / 1000)
    .toFixed(2)
    .replace(/\.?0+$/, '')
    .replace('.', ',');

const currentTime = (): string =>
  new Date().toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  });

const sumMl = (entries: WaterEntry[] = []): number =>
  entries.reduce((total, entry) => total + entry.ml, 0);

export const WaterTracker = () => {
  const [state, setState, hydrated] = usePersistentState<WaterState>(
    WATER_STORAGE_KEY,
    initialWaterState
  );
  const today = useToday();
  const [customMl, setCustomMl] = useState('');
  const [customError, setCustomError] = useState('');

  const entries = useMemo(
    () => (today ? (state.days[today] ?? []) : []),
    [state.days, today]
  );
  const totalMl = sumMl(entries);
  const percent = Math.min(100, Math.round((totalMl / state.goalMl) * 100));
  const isGoalReached = totalMl >= state.goalMl;
  const leftMl = Math.max(0, state.goalMl - totalMl);
  const statusText = isGoalReached
    ? 'Цель на сегодня выполнена'
    : `Осталось ${formatLiters(leftMl)} л из ${formatLiters(state.goalMl)} л`;

  const week = useMemo(() => {
    if (!today) return [];
    return Array.from({ length: 7 }, (_, i) => {
      const key = shiftDateKey(today, i - 6);
      return { key, ml: sumMl(state.days[key]) };
    });
  }, [state.days, today]);

  const addWater = (ml: number) => {
    if (!today) return;
    const entry: WaterEntry = { id: createId(), ml, time: currentTime() };
    setState((prev) => ({
      ...prev,
      days: { ...prev.days, [today]: [...(prev.days[today] ?? []), entry] },
    }));
  };

  const removeEntry = (id: string) => {
    if (!today) return;
    setState((prev) => ({
      ...prev,
      days: {
        ...prev.days,
        [today]: (prev.days[today] ?? []).filter((entry) => entry.id !== id),
      },
    }));
  };

  const changeGoal = (delta: number) => {
    setState((prev) => ({
      ...prev,
      goalMl: Math.min(MAX_GOAL_ML, Math.max(MIN_GOAL_ML, prev.goalMl + delta)),
    }));
  };

  const handleCustomSubmit = (event: FormEvent) => {
    event.preventDefault();
    const ml = Number(customMl);
    if (!Number.isFinite(ml) || ml < 1 || ml > MAX_SERVING_ML) {
      setCustomError(`Введите объём от 1 до ${MAX_SERVING_ML} мл`);
      return;
    }
    setCustomError('');
    addWater(Math.round(ml));
    setCustomMl('');
  };

  const weekMax = Math.max(state.goalMl, ...week.map((day) => day.ml));
  const ready = hydrated && Boolean(today);

  return (
    <PageShell
      title="Водичька"
      lead="Отмечайте выпитую воду. Данные хранятся только в этом браузере."
    >
      <div className={styles.grid}>
        <section className={`${styles.card} ${styles.today}`}>
          <div className={styles.glassWrap}>
            <div
              className={styles.glass}
              role="img"
              aria-label={`Выпито ${percent}% от дневной цели`}
            >
              <div
                className={styles.fill}
                style={{ height: ready ? `${percent}%` : '0%' }}
              />
            </div>
          </div>

          <div className={styles.summary}>
            <p className={styles.total} aria-live="polite">
              {ready ? formatLiters(totalMl) : '0'} <small>л</small>
            </p>
            <p className={styles.status}>{ready ? statusText : 'Загрузка…'}</p>

            <div
              className={styles.quick}
              role="group"
              aria-label="Добавить воду"
            >
              {QUICK_SERVINGS_ML.map((ml) => (
                <button
                  key={ml}
                  type="button"
                  className={styles.chip}
                  disabled={!ready}
                  onClick={() => addWater(ml)}
                >
                  +{ml} мл
                </button>
              ))}
            </div>

            <form className={styles.custom} onSubmit={handleCustomSubmit}>
              <label className={styles.customLabel} htmlFor="water-custom">
                Другой объём, мл
              </label>
              <div className={styles.customRow}>
                <input
                  id="water-custom"
                  className={styles.customInput}
                  type="number"
                  inputMode="numeric"
                  min="1"
                  max={MAX_SERVING_ML}
                  placeholder="например, 400"
                  value={customMl}
                  aria-invalid={Boolean(customError)}
                  aria-describedby={customError ? 'water-error' : undefined}
                  onChange={(event) => setCustomMl(event.target.value)}
                />
                <button
                  type="submit"
                  className={styles.submit}
                  disabled={!ready}
                >
                  Добавить
                </button>
              </div>
              {customError && (
                <p id="water-error" className={styles.error} role="alert">
                  {customError}
                </p>
              )}
            </form>
          </div>
        </section>

        <section className={styles.card}>
          <h2 className={styles.heading}>Цель на день</h2>
          <div className={styles.goal}>
            <button
              type="button"
              className={styles.round}
              aria-label="Уменьшить цель"
              disabled={state.goalMl <= MIN_GOAL_ML}
              onClick={() => changeGoal(-GOAL_STEP_ML)}
            >
              −
            </button>
            <p className={styles.goalValue}>
              {formatLiters(state.goalMl)} <small>л</small>
            </p>
            <button
              type="button"
              className={styles.round}
              aria-label="Увеличить цель"
              disabled={state.goalMl >= MAX_GOAL_ML}
              onClick={() => changeGoal(GOAL_STEP_ML)}
            >
              +
            </button>
          </div>

          <h2 className={styles.heading}>Неделя</h2>
          <ul className={styles.week}>
            {week.map((day) => (
              <li key={day.key} className={styles.weekDay}>
                <div className={styles.bar}>
                  <div
                    className={
                      day.ml >= state.goalMl
                        ? `${styles.barFill} ${styles.barDone}`
                        : styles.barFill
                    }
                    style={{ height: `${(day.ml / weekMax) * 100}%` }}
                  />
                </div>
                <span className={styles.weekLabel}>
                  {formatWeekday(day.key)}
                </span>
                <span className="sr-only">{formatLiters(day.ml)} л</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${styles.card} ${styles.log}`}>
          <h2 className={styles.heading}>Сегодня выпито</h2>
          {ready && entries.length === 0 && (
            <p className={styles.empty}>
              Пока ничего. Нажмите на порцию, чтобы добавить первый стакан.
            </p>
          )}
          <ul className={styles.entries}>
            {[...entries].reverse().map((entry) => (
              <li key={entry.id} className={styles.entry}>
                <span className={styles.entryTime}>{entry.time}</span>
                <span className={styles.entryMl}>{entry.ml} мл</span>
                <button
                  type="button"
                  className={styles.remove}
                  aria-label={`Удалить запись ${entry.ml} мл в ${entry.time}`}
                  onClick={() => removeEntry(entry.id)}
                >
                  Удалить
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageShell>
  );
};

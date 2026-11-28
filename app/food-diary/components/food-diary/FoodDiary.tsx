'use client';

import { useMemo, useState } from 'react';

import PageShell from '@/components/page-shell';
import { usePersistentState } from '@/hooks/use-persistent-state';
import { useToday } from '@/hooks/use-today';
import { createId, formatDayLong, shiftDateKey } from '@/utils/date';

import { type Product } from '../../../harvard-plate/harvard-plate.types';
import {
  DIARY_STORAGE_KEY,
  GOAL_STEP_KCAL,
  initialDiaryState,
  MAX_AMOUNT,
  MAX_GOAL_KCAL,
  MAX_SEARCH_RESULTS,
  MEAL_SLOTS,
  MIN_GOAL_KCAL,
} from '../../food-diary.constants';
import { DiaryEntry, DiaryState, MealSlot } from '../../food-diary.types';
import {
  createEntry,
  entryCalories,
  searchProducts,
  sumEntries,
} from '../../food-diary.utils';

import styles from './food-diary.module.css';

const round = (value: number): number => Math.round(value);

export const FoodDiary = () => {
  const [state, setState, hydrated] = usePersistentState<DiaryState>(
    DIARY_STORAGE_KEY,
    initialDiaryState
  );
  const today = useToday();
  const [pickedDate, setPickedDate] = useState<string | null>(null);
  const [addingTo, setAddingTo] = useState<MealSlot | null>(null);
  const [query, setQuery] = useState('');

  const date = pickedDate ?? today;
  const isToday = date === today;
  const ready = hydrated && Boolean(date);

  const entries = useMemo(
    () => (date ? (state.days[date] ?? []) : []),
    [state.days, date]
  );
  const totals = useMemo(() => sumEntries(entries), [entries]);
  const results = useMemo(
    () => searchProducts(query, MAX_SEARCH_RESULTS),
    [query]
  );

  const kcal = round(totals.calories);
  const percent = Math.min(100, Math.round((kcal / state.goalKcal) * 100));
  const isOver = kcal > state.goalKcal;

  const updateDay = (update: (list: DiaryEntry[]) => DiaryEntry[]) => {
    if (!date) return;
    setState((prev) => ({
      ...prev,
      days: { ...prev.days, [date]: update(prev.days[date] ?? []) },
    }));
  };

  const addProduct = (product: Product) => {
    if (!addingTo) return;
    updateDay((list) => [...list, createEntry(product, addingTo, createId())]);
    setQuery('');
    setAddingTo(null);
  };

  const changeAmount = (id: string, value: string) => {
    const amount = Math.min(MAX_AMOUNT, Math.max(0, Number(value) || 0));
    updateDay((list) =>
      list.map((entry) => (entry.id === id ? { ...entry, amount } : entry))
    );
  };

  const removeEntry = (id: string) =>
    updateDay((list) => list.filter((entry) => entry.id !== id));

  const changeGoal = (delta: number) =>
    setState((prev) => ({
      ...prev,
      goalKcal: Math.min(
        MAX_GOAL_KCAL,
        Math.max(MIN_GOAL_KCAL, prev.goalKcal + delta)
      ),
    }));

  const openAdd = (slot: MealSlot) => {
    setQuery('');
    setAddingTo((current) => (current === slot ? null : slot));
  };

  return (
    <PageShell
      title="Дневник питания"
      lead={
        'Записывайте, что съели, и следите за калориями и БЖУ. ' +
        'Данные хранятся только в этом браузере.'
      }
    >
      <div className={styles.dayBar}>
        <button
          type="button"
          className={styles.round}
          aria-label="Предыдущий день"
          disabled={!date}
          onClick={() => date && setPickedDate(shiftDateKey(date, -1))}
        >
          ‹
        </button>
        <p className={styles.dayLabel} aria-live="polite">
          {date ? formatDayLong(date) : ' '}
          {isToday && <span className={styles.todayTag}>сегодня</span>}
        </p>
        <button
          type="button"
          className={styles.round}
          aria-label="Следующий день"
          disabled={!date || isToday}
          onClick={() => date && setPickedDate(shiftDateKey(date, 1))}
        >
          ›
        </button>
      </div>

      <div className={styles.layout}>
        <section className={`${styles.card} ${styles.summary}`}>
          <h2 className={styles.heading}>Итого за день</h2>
          <p className={styles.kcal}>
            {ready ? kcal : 0} <small>из {state.goalKcal} ккал</small>
          </p>
          <div
            className={styles.progress}
            role="progressbar"
            aria-label="Калории за день"
            aria-valuemin={0}
            aria-valuemax={state.goalKcal}
            aria-valuenow={Math.min(kcal, state.goalKcal)}
          >
            <div
              className={isOver ? `${styles.bar} ${styles.over}` : styles.bar}
              style={{ width: `${ready ? percent : 0}%` }}
            />
          </div>
          <p className={styles.hint}>
            {isOver
              ? `Выше цели на ${kcal - state.goalKcal} ккал`
              : `Осталось ${Math.max(0, state.goalKcal - kcal)} ккал`}
          </p>

          <dl className={styles.macros}>
            <div className={styles.macro}>
              <dt>Белки</dt>
              <dd>{round(totals.proteins)} г</dd>
            </div>
            <div className={styles.macro}>
              <dt>Жиры</dt>
              <dd>{round(totals.fats)} г</dd>
            </div>
            <div className={styles.macro}>
              <dt>Углеводы</dt>
              <dd>{round(totals.carbohydrates)} г</dd>
            </div>
          </dl>

          <div className={styles.goal}>
            <span>Цель на день</span>
            <div className={styles.goalControls}>
              <button
                type="button"
                className={styles.round}
                aria-label="Уменьшить цель"
                disabled={state.goalKcal <= MIN_GOAL_KCAL}
                onClick={() => changeGoal(-GOAL_STEP_KCAL)}
              >
                −
              </button>
              <strong>{state.goalKcal}</strong>
              <button
                type="button"
                className={styles.round}
                aria-label="Увеличить цель"
                disabled={state.goalKcal >= MAX_GOAL_KCAL}
                onClick={() => changeGoal(GOAL_STEP_KCAL)}
              >
                +
              </button>
            </div>
          </div>
        </section>

        <div className={styles.meals}>
          {MEAL_SLOTS.map(({ slot, title }) => {
            const slotEntries = entries.filter((entry) => entry.slot === slot);
            const slotKcal = round(sumEntries(slotEntries).calories);
            const isAdding = addingTo === slot;

            return (
              <section key={slot} className={styles.card}>
                <header className={styles.mealHeader}>
                  <h2 className={styles.heading}>{title}</h2>
                  <span className={styles.mealKcal}>{slotKcal} ккал</span>
                </header>

                {ready && slotEntries.length === 0 && !isAdding && (
                  <p className={styles.empty}>Пока пусто.</p>
                )}

                <ul className={styles.entries}>
                  {slotEntries.map((entry) => (
                    <li key={entry.id} className={styles.entry}>
                      <div className={styles.entryName}>
                        <span>{entry.name}</span>
                        <small>{round(entryCalories(entry))} ккал</small>
                      </div>
                      <label className={styles.amount}>
                        <span className="sr-only">
                          Количество, {entry.unit}: {entry.name}
                        </span>
                        <input
                          type="number"
                          inputMode="numeric"
                          min="0"
                          max={MAX_AMOUNT}
                          value={entry.amount}
                          onChange={(event) =>
                            changeAmount(entry.id, event.target.value)
                          }
                        />
                        <span aria-hidden="true">{entry.unit}</span>
                      </label>
                      <button
                        type="button"
                        className={styles.remove}
                        aria-label={`Удалить ${entry.name}`}
                        onClick={() => removeEntry(entry.id)}
                      >
                        ×
                      </button>
                    </li>
                  ))}
                </ul>

                {isAdding ? (
                  <div className={styles.add}>
                    <input
                      className={styles.search}
                      type="search"
                      placeholder="Название продукта или напитка"
                      aria-label={`Найти продукт для приёма «${title}»`}
                      value={query}
                      autoFocus
                      onChange={(event) => setQuery(event.target.value)}
                    />
                    {query.trim() && results.length === 0 && (
                      <p className={styles.empty}>
                        Ничего не нашлось. Попробуйте другое слово.
                      </p>
                    )}
                    <ul className={styles.results}>
                      {results.map((product) => (
                        <li key={product.id}>
                          <button
                            type="button"
                            className={styles.result}
                            onClick={() => addProduct(product)}
                          >
                            <span>{product.name}</span>
                            <small>
                              {product.calories} ккал {product.unit}
                            </small>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <button
                    type="button"
                    className={styles.addButton}
                    disabled={!ready}
                    onClick={() => openAdd(slot)}
                  >
                    Добавить в «{title.toLowerCase()}»
                  </button>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
};

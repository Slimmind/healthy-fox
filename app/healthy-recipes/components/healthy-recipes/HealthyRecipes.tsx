'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

import PageShell from '@/components/page-shell';
import { ROUTES } from '@/constants/routes';
import { useChosenProducts } from '@/store/products';

import { recipes } from '../../healthy-recipes.data';
import { RecipeMeal } from '../../healthy-recipes.types';
import {
  matchRecipes,
  MEAL_FILTERS,
  MEAL_TITLES,
} from '../../healthy-recipes.utils';

import styles from './healthy-recipes.module.css';

export const HealthyRecipes = () => {
  const chosenProducts = useChosenProducts();
  const [meal, setMeal] = useState<RecipeMeal | 'all'>('all');

  const chosenNames = useMemo(
    () => chosenProducts.map((product) => product.name),
    [chosenProducts]
  );
  const hasChosen = chosenNames.length > 0;

  const visible = useMemo(
    () =>
      matchRecipes(recipes, chosenNames).filter(
        ({ recipe }) => meal === 'all' || recipe.meal === meal
      ),
    [chosenNames, meal]
  );

  return (
    <PageShell
      title="Здоровые рецепты"
      lead={
        'Простые блюда, которые легко уложить в правило тарелки. ' +
        'Калорийность примерная, на одну порцию.'
      }
    >
      <div className={styles.banner}>
        {hasChosen ? (
          <p>
            Рецепты с вашими продуктами с «Тарелочьки» идут первыми. Выбрано
            продуктов: <strong>{chosenNames.length}</strong>.
          </p>
        ) : (
          <p>
            Выберите продукты на «Тарелочьке», и рецепты с ними появятся в
            начале списка.{' '}
            <Link className={styles.link} href={ROUTES.HARVARD_PLATE}>
              Собрать тарелку
            </Link>
          </p>
        )}
      </div>

      <div className={styles.filters} role="group" aria-label="Приём пищи">
        {MEAL_FILTERS.map((filter) => (
          <button
            key={filter.value}
            type="button"
            className={styles.filter}
            aria-pressed={meal === filter.value}
            onClick={() => setMeal(filter.value)}
          >
            {filter.title}
          </button>
        ))}
      </div>

      <ul className={styles.list}>
        {visible.map(({ recipe, matched }) => (
          <li key={recipe.id}>
            <article className={styles.card}>
              <header className={styles.cardHeader}>
                <h2 className={styles.title}>{recipe.title}</h2>
                <p className={styles.meta}>
                  <span>{MEAL_TITLES[recipe.meal]}</span>
                  <span>{recipe.minutes} мин</span>
                  <span>≈ {recipe.kcal} ккал</span>
                  <span>
                    {recipe.servings}{' '}
                    {recipe.servings === 1 ? 'порция' : 'порции'}
                  </span>
                </p>
              </header>

              <p className={styles.summary}>{recipe.summary}</p>

              {matched.length > 0 && (
                <p className={styles.match}>
                  С вашей тарелки: {matched.join(', ')}
                </p>
              )}

              <details className={styles.details}>
                <summary className={styles.summaryToggle}>
                  Ингредиенты и приготовление
                </summary>
                <h3 className={styles.subheading}>Ингредиенты</h3>
                <ul className={styles.ingredients}>
                  {recipe.ingredients.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <h3 className={styles.subheading}>Приготовление</h3>
                <ol className={styles.steps}>
                  {recipe.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </details>
            </article>
          </li>
        ))}
      </ul>
    </PageShell>
  );
};

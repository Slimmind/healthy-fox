import drinks from '@/drinks.json';
import meals from '@/meals.json';

import { type Product } from '../harvard-plate/harvard-plate.types';

import { DiaryEntry, DiaryTotals } from './food-diary.types';

const isDrink = (product: Product): boolean => product.unit.includes('мл');

/** All products and drinks the diary can add. */
export const diaryProducts: Product[] = [
  ...(meals as unknown as Product[]),
  ...(drinks as unknown as Product[]),
];

export const searchProducts = (query: string, limit: number): Product[] => {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];
  return diaryProducts
    .filter((product) => product.name.toLowerCase().includes(normalized))
    .slice(0, limit);
};

export const defaultAmount = (product: Product): number =>
  product.portionSize || product.unitValue || 100;

export const createEntry = (
  product: Product,
  slot: DiaryEntry['slot'],
  id: string
): DiaryEntry => {
  const base = product.unitValue || 100;
  return {
    id,
    slot,
    productId: product.id,
    name: product.name,
    amount: defaultAmount(product),
    unit: isDrink(product) ? 'мл' : 'г',
    perUnit: {
      calories: (product.calories || 0) / base,
      proteins: (product.proteins || 0) / base,
      fats: (product.fats || 0) / base,
      carbohydrates: (product.carbohydrates || 0) / base,
    },
  };
};

export const entryCalories = (entry: DiaryEntry): number =>
  entry.perUnit.calories * entry.amount;

export const sumEntries = (entries: DiaryEntry[]): DiaryTotals =>
  entries.reduce<DiaryTotals>(
    (total, entry) => ({
      calories: total.calories + entry.perUnit.calories * entry.amount,
      proteins: total.proteins + entry.perUnit.proteins * entry.amount,
      fats: total.fats + entry.perUnit.fats * entry.amount,
      carbohydrates:
        total.carbohydrates + entry.perUnit.carbohydrates * entry.amount,
    }),
    { calories: 0, proteins: 0, fats: 0, carbohydrates: 0 }
  );

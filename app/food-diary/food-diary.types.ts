export type MealSlot = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export type DiaryEntry = {
  id: string;
  slot: MealSlot;
  productId: string;
  name: string;
  /** Grams for food, milliliters for drinks */
  amount: number;
  unit: 'г' | 'мл';
  /** Values per 1 gram (or 1 ml), saved when the entry is added */
  perUnit: {
    calories: number;
    proteins: number;
    fats: number;
    carbohydrates: number;
  };
};

export type DiaryState = {
  goalKcal: number;
  /** Entries grouped by local date, "YYYY-MM-DD" */
  days: Record<string, DiaryEntry[]>;
};

export type DiaryTotals = {
  calories: number;
  proteins: number;
  fats: number;
  carbohydrates: number;
};

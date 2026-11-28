import { DiaryState, MealSlot } from './food-diary.types';

export const DIARY_STORAGE_KEY = 'healthy-fox:diary';

export const DEFAULT_GOAL_KCAL = 2000;
export const MIN_GOAL_KCAL = 1000;
export const MAX_GOAL_KCAL = 5000;
export const GOAL_STEP_KCAL = 100;
export const MAX_AMOUNT = 5000;
export const MAX_SEARCH_RESULTS = 8;

export const MEAL_SLOTS: { slot: MealSlot; title: string }[] = [
  { slot: 'breakfast', title: 'Завтрак' },
  { slot: 'lunch', title: 'Обед' },
  { slot: 'dinner', title: 'Ужин' },
  { slot: 'snack', title: 'Перекус' },
];

export const initialDiaryState: DiaryState = {
  goalKcal: DEFAULT_GOAL_KCAL,
  days: {},
};

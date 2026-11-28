export type RecipeMeal = 'breakfast' | 'lunch' | 'dinner';

export type Recipe = {
  id: string;
  title: string;
  meal: RecipeMeal;
  minutes: number;
  servings: number;
  /** Approximate calories per serving */
  kcal: number;
  summary: string;
  ingredients: string[];
  steps: string[];
  /**
   * Lowercase word stems. A recipe matches a chosen product when the product
   * name contains one of them (for example "овсян" for "Овсянка на воде").
   */
  keywords: string[];
};

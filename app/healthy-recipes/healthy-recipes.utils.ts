import { Recipe, RecipeMeal } from './healthy-recipes.types';

export type RecipeMatch = {
  recipe: Recipe;
  /** Names of chosen products that the recipe uses */
  matched: string[];
};

export const MEAL_FILTERS: { value: RecipeMeal | 'all'; title: string }[] = [
  { value: 'all', title: 'Все' },
  { value: 'breakfast', title: 'Завтрак' },
  { value: 'lunch', title: 'Обед' },
  { value: 'dinner', title: 'Ужин' },
];

export const MEAL_TITLES: Record<RecipeMeal, string> = {
  breakfast: 'Завтрак',
  lunch: 'Обед',
  dinner: 'Ужин',
};

/** Recipes with the chosen products they use, best match first. */
export const matchRecipes = (
  recipes: Recipe[],
  productNames: string[]
): RecipeMatch[] => {
  const names = productNames.map((name) => name.toLowerCase());

  return recipes
    .map((recipe) => ({
      recipe,
      matched: productNames.filter((_, index) =>
        recipe.keywords.some((keyword) => names[index].includes(keyword))
      ),
    }))
    .sort((a, b) => b.matched.length - a.matched.length);
};

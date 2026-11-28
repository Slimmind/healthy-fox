import type { Metadata } from 'next';

import HealthyRecipes from './components/healthy-recipes';

export const metadata: Metadata = {
  title: 'Здоровые рецепты',
  description: 'Простые рецепты по правилу тарелки Гарварда.',
};

export default function HealthyRecipesPage() {
  return <HealthyRecipes />;
}

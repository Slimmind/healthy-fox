import type { Metadata } from 'next';

import FoodDiary from './components/food-diary';

export const metadata: Metadata = {
  title: 'Дневник питания',
  description: 'Записывайте приёмы пищи и следите за калориями и БЖУ.',
};

export default function FoodDiaryPage() {
  return <FoodDiary />;
}

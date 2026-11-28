import { Metadata } from 'next';

import HarvardPlate from './components/harvard-plate';

export const metadata: Metadata = {
  title: 'Тарелочька',
  description: 'Конструктор здорового завтрака, обеда и ужина.',
};

export default function HarvardPlatePage() {
  return <HarvardPlate />;
}

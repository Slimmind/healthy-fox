import type { Metadata } from 'next';

import WaterTracker from './components/water-tracker';

export const metadata: Metadata = {
  title: 'Водичька',
  description: 'Трекер воды: отмечайте выпитое и следите за дневной целью.',
};

export default function WaterTrackerPage() {
  return <WaterTracker />;
}

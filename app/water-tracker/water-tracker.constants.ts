import { WaterState } from './water-tracker.types';

export const WATER_STORAGE_KEY = 'healthy-fox:water';

export const DEFAULT_GOAL_ML = 2000;
export const MIN_GOAL_ML = 500;
export const MAX_GOAL_ML = 6000;
export const GOAL_STEP_ML = 250;
export const MAX_SERVING_ML = 2000;

export const QUICK_SERVINGS_ML = [150, 250, 330, 500];

export const initialWaterState: WaterState = {
  goalMl: DEFAULT_GOAL_ML,
  days: {},
};

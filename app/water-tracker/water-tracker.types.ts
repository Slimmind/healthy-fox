export type WaterEntry = {
  id: string;
  ml: number;
  /** Local time, "HH:MM" */
  time: string;
};

export type WaterState = {
  goalMl: number;
  /** Entries grouped by local date, "YYYY-MM-DD" */
  days: Record<string, WaterEntry[]>;
};

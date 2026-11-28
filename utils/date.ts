const pad = (value: number): string => String(value).padStart(2, '0');

/** Local date as "YYYY-MM-DD". */
export const toDateKey = (date: Date): string =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const fromDateKey = (key: string): Date => {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
};

export const shiftDateKey = (key: string, days: number): string => {
  const date = fromDateKey(key);
  date.setDate(date.getDate() + days);
  return toDateKey(date);
};

export const formatDayLong = (key: string): string =>
  fromDateKey(key).toLocaleDateString('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

export const formatWeekday = (key: string): string =>
  fromDateKey(key).toLocaleDateString('ru-RU', { weekday: 'short' });

export const createId = (): string =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

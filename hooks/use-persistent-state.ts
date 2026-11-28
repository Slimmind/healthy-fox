import { Dispatch, SetStateAction, useEffect, useState } from 'react';

/**
 * useState that is saved to localStorage.
 * The saved value is read after mount, so the server and the first client
 * render match. `hydrated` turns true once the saved value is applied.
 */
export const usePersistentState = <T>(
  key: string,
  initialValue: T
): [T, Dispatch<SetStateAction<T>>, boolean] => {
  const [value, setValue] = useState<T>(initialValue);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setValue(JSON.parse(raw) as T);
    } catch {
      // broken or blocked storage: keep the initial value
    }
    setHydrated(true);
  }, [key]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage is full or blocked: the data lives until the page is closed
    }
  }, [key, value, hydrated]);

  return [value, setValue, hydrated];
};

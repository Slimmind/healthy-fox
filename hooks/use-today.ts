import { useEffect, useState } from 'react';

import { toDateKey } from '@/utils/date';

/** Today's date key. Empty on the server and the first render. */
export const useToday = (): string => {
  const [today, setToday] = useState('');

  useEffect(() => {
    setToday(toDateKey(new Date()));
  }, []);

  return today;
};

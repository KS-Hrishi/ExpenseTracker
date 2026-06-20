import { useCallback, useEffect, useState } from 'react';
import { storage } from '@/services/storage';

/**
 * A small generic hook that keeps a piece of React state mirrored to
 * localStorage. Handy for UI preferences (e.g. dashboard widget order) that
 * don't belong in the main app store.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
): [T, (value: T | ((prev: T) => T)) => void] {
  const [value, setValue] = useState<T>(() => storage.get<T>(key, initialValue));

  useEffect(() => {
    storage.set(key, value);
  }, [key, value]);

  const set = useCallback((next: T | ((prev: T) => T)) => {
    setValue((prev) =>
      typeof next === 'function' ? (next as (p: T) => T)(prev) : next,
    );
  }, []);

  return [value, set];
}

/**
 * Thin, type-safe wrapper around localStorage.
 *
 * Centralising access here means:
 *  - JSON (de)serialisation happens in one place
 *  - errors (quota, private mode, malformed JSON) are handled gracefully
 *  - swapping the persistence layer later (IndexedDB, a REST API) only
 *    touches this file.
 */

export const storage = {
  /** Read and parse a value, returning `fallback` if absent or invalid. */
  get<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw) as T;
    } catch (error) {
      console.error(`[storage] Failed to read "${key}":`, error);
      return fallback;
    }
  },

  /** Serialise and write a value. Returns true on success. */
  set<T>(key: string, value: T): boolean {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`[storage] Failed to write "${key}":`, error);
      return false;
    }
  },

  /** Remove a key. */
  remove(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`[storage] Failed to remove "${key}":`, error);
    }
  },
};

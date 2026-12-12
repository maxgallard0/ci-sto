import { useSyncExternalStore } from 'react';

/**
 * Example data for screens that are not connected to Supabase yet.
 *
 * Each preview feature keeps its data in a store made with createPreviewStore.
 * The data lives in memory only: it resets when the app restarts.
 * Keep the same shapes as the real data, so connecting Supabase later only
 * changes where the data comes from, not the screens.
 */
export function createPreviewStore<T>(initial: T) {
  let state = initial;
  const listeners = new Set<() => void>();
  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };
  const get = () => state;
  const set = (next: T | ((prev: T) => T)) => {
    state = typeof next === 'function' ? (next as (prev: T) => T)(state) : next;
    listeners.forEach((l) => l());
  };
  // Named like a hook so the React Compiler keeps it as a hook. Do not rename it to `use`.
  const useSnapshot = () => useSyncExternalStore(subscribe, get, get);
  return { get, set, useSnapshot, reset: () => set(initial) };
}

import { useState } from "react";

// works like useState, but the value is still there after a reload
export function useLocalStorage<T>(key: string, start: T) {
  const [value, setValue] = useState<T>(() => {
    // this function runs only in the first render
    try {
      const saved = localStorage.getItem(key);
      return saved === null ? start : (JSON.parse(saved) as T);
    } catch {
      return start;
    }
  });

  function save(newValue: T) {
    setValue(newValue);
    try {
      localStorage.setItem(key, JSON.stringify(newValue));
    } catch {
      // the storage is full or blocked. The app still works.
    }
  }

  return [value, save] as const; // as const: a tuple, like useState
}

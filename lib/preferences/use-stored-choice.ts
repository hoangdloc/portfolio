"use client";

import { useEffect, useState } from "react";

export function useStoredChoice<T extends string>(
  key: string,
  options: readonly T[],
  fallback: T,
  apply?: (choice: T) => void,
) {
  const [choice, setChoice] = useState<T>(fallback);

  useEffect(() => {
    function restore() {
      let saved = fallback;
      try {
        const value = localStorage.getItem(key);
        saved = options.find((option) => option === value) ?? fallback;
      } catch {
        // Use the default when storage is unavailable.
      }
      apply?.(saved);
      setChoice(saved);
    }

    restore();
    window.addEventListener("storage", restore);
    return () => window.removeEventListener("storage", restore);
  }, [apply, fallback, key, options]);

  function choose(next: T) {
    apply?.(next);
    setChoice(next);
    try {
      localStorage.setItem(key, next);
    } catch {
      // The selection still applies for this visit when storage is unavailable.
    }
  }

  return [choice, choose] as const;
}

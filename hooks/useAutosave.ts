"use client";

import { useEffect, useState } from "react";

export function useAutosave<T>(value: T, onSave: (value: T) => void, delay = 700) {
  const [status, setStatus] = useState<"saved" | "saving" | "offline">("saved");

  useEffect(() => {
    setStatus(navigator.onLine ? "saving" : "offline");
    const timeout = window.setTimeout(() => {
      onSave(value);
      setStatus(navigator.onLine ? "saved" : "offline");
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [delay, onSave, value]);

  return status;
}

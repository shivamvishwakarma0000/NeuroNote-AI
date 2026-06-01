"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { loadTheme, saveTheme } from "@/lib/storage";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const saved = loadTheme() === "dark" ? "dark" : "light";
    setTheme(saved);
    document.documentElement.classList.toggle("dark", saved === "dark");
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    saveTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
  }

  const Icon = theme === "dark" ? Sun : Moon;

  return (
    <button
      onClick={toggleTheme}
      className="touch-target rounded-lg bg-[rgb(var(--surface-muted))] px-3 font-bold"
      aria-label="Toggle theme"
      title="Toggle theme"
    >
      <Icon size={19} />
    </button>
  );
}

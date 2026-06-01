import type { Note } from "@/types/note";

const NOTES_KEY = "neuronote.notes";
const THEME_KEY = "neuronote.theme";

export function loadNotes(fallback: Note[]) {
  if (typeof window === "undefined") return fallback;
  const raw = window.localStorage.getItem(NOTES_KEY);
  if (!raw) return fallback;

  try {
    return JSON.parse(raw) as Note[];
  } catch {
    return fallback;
  }
}

export function saveNotes(notes: Note[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}

export function loadTheme() {
  if (typeof window === "undefined") return "light";
  return window.localStorage.getItem(THEME_KEY) ?? "light";
}

export function saveTheme(theme: "light" | "dark") {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(THEME_KEY, theme);
}

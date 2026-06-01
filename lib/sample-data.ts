import type { Note } from "@/types/note";

export const sampleNotes: Note[] = [
  {
    id: "ml-basics",
    title: "Machine Learning Basics",
    content:
      "Machine learning lets computers learn patterns from data instead of being explicitly programmed for every rule.",
    kind: "text",
    folder: "Study",
    category: "AI",
    isPinned: true,
    isFavorite: true,
    updatedAt: "Today, 10:20",
  },
  {
    id: "quadratic-practice",
    title: "Quadratic Practice",
    content: "x^2 + 5x + 6 = 0\n\nAsk AI to solve and show steps.",
    kind: "mixed",
    folder: "Math",
    category: "Algebra",
    isPinned: false,
    isFavorite: true,
    updatedAt: "Today, 09:05",
  },
  {
    id: "physics-pdf",
    title: "Physics Chapter PDF",
    content: "Highlighted section about motion and force.",
    kind: "pdf",
    folder: "Study",
    category: "Physics",
    isPinned: false,
    isFavorite: false,
    updatedAt: "Yesterday",
  },
];

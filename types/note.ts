export type NoteKind = "text" | "drawing" | "pdf" | "voice" | "mixed";

export type Note = {
  id: string;
  title: string;
  content: string;
  kind: NoteKind;
  folder: string;
  category: string;
  isPinned: boolean;
  isFavorite: boolean;
  updatedAt: string;
};

export type AiAction = "Explain" | "Solve" | "Summarize" | "Translate" | "Rewrite" | "Simplify";

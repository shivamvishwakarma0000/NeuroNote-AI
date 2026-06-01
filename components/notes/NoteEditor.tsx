"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { CheckCircle2, CloudOff, Save, Sparkles } from "lucide-react";
import { SmartSelectionMenu } from "@/components/ai/SmartSelectionMenu";
import { useAutosave } from "@/hooks/useAutosave";
import { trySolveInlineMath } from "@/lib/math";
import { loadNotes, saveNotes } from "@/lib/storage";
import { sampleNotes } from "@/lib/sample-data";
import type { Note } from "@/types/note";

export function NoteEditor() {
  const [notes, setNotes] = useState<Note[]>(sampleNotes);
  const [activeId, setActiveId] = useState(sampleNotes[0].id);

  useEffect(() => {
    setNotes(loadNotes(sampleNotes));
  }, []);

  const activeNote = useMemo(() => notes.find((note) => note.id === activeId) ?? notes[0], [activeId, notes]);
  const instantMath = activeNote ? trySolveInlineMath(activeNote.content) : null;

  const persist = useCallback((nextNotes: Note[]) => saveNotes(nextNotes), []);
  const status = useAutosave(notes, persist);

  function updateActive(patch: Partial<Note>) {
    setNotes((current) =>
      current.map((note) =>
        note.id === activeNote.id ? { ...note, ...patch, updatedAt: "Just now" } : note
      )
    );
  }

  function createNote() {
    const note: Note = {
      id: crypto.randomUUID(),
      title: "Untitled Note",
      content: "",
      kind: "text",
      folder: "Inbox",
      category: "General",
      isPinned: false,
      isFavorite: false,
      updatedAt: "Just now",
    };
    setNotes((current) => [note, ...current]);
    setActiveId(note.id);
  }

  if (!activeNote) return null;

  return (
    <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
      <aside className="flex gap-2 overflow-x-auto no-scrollbar lg:block lg:space-y-2 lg:overflow-visible">
        <button
          onClick={createNote}
          className="touch-target shrink-0 rounded-lg bg-[rgb(var(--primary))] px-4 text-sm font-bold text-[rgb(var(--primary-contrast))] lg:w-full"
        >
          New Note
        </button>
        {notes.map((note) => (
          <button
            key={note.id}
            onClick={() => setActiveId(note.id)}
            className={`touch-target min-w-48 rounded-lg border px-3 text-left text-sm font-semibold lg:w-full ${
              activeId === note.id
                ? "border-[rgb(var(--primary))] bg-[rgb(var(--surface))] text-[rgb(var(--text))]"
                : "border-[rgb(var(--border))] bg-transparent text-[rgb(var(--muted))]"
            }`}
          >
            <span className="block truncate">{note.title}</span>
          </button>
        ))}
      </aside>

      <section className="rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[rgb(var(--muted))]">
            {status === "saved" ? <CheckCircle2 size={16} className="text-mint" /> : null}
            {status === "saving" ? <Save size={16} className="text-amber" /> : null}
            {status === "offline" ? <CloudOff size={16} className="text-coral" /> : null}
            <span>{status === "saved" ? "Saved" : status === "saving" ? "Saving..." : "Offline"}</span>
          </div>
          <button className="touch-target rounded-lg bg-[rgb(var(--surface-muted))] px-3 text-sm font-bold">
            <Sparkles size={16} className="mr-1 inline" />
            AI
          </button>
        </div>

        <input
          value={activeNote.title}
          onChange={(event) => updateActive({ title: event.target.value })}
          className="w-full border-0 bg-transparent text-2xl font-bold outline-none"
          aria-label="Note title"
        />
        <textarea
          value={activeNote.content}
          onChange={(event) => updateActive({ content: event.target.value })}
          className="mt-4 min-h-[44dvh] w-full resize-none border-0 bg-transparent text-base leading-7 outline-none"
          placeholder="Write, paste, or solve: 2 + 2 = ?"
          aria-label="Note content"
        />

        {instantMath ? (
          <div className="mt-3 rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface-muted))] p-3">
            <p className="text-xs font-bold uppercase text-[rgb(var(--muted))]">Instant math</p>
            <p className="mt-1 text-lg font-bold">{instantMath}</p>
          </div>
        ) : null}

        <div className="mt-3 border-t border-[rgb(var(--border))] pt-2">
          <SmartSelectionMenu compact />
        </div>
      </section>
    </div>
  );
}

import Link from "next/link";
import { FileText, Heart, Mic, Paintbrush, Pin, Star } from "lucide-react";
import type { Note } from "@/types/note";

const icons = {
  text: FileText,
  drawing: Paintbrush,
  pdf: FileText,
  voice: Mic,
  mixed: Star,
};

export function NoteCard({ note }: { note: Note }) {
  const Icon = icons[note.kind];

  return (
    <Link
      href={`/notes?id=${note.id}`}
      className="block rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-4 shadow-sm transition active:scale-[0.99]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[rgb(var(--surface-muted))] text-[rgb(var(--primary))]">
            <Icon size={20} />
          </div>
          <div className="min-w-0">
            <h2 className="truncate text-base font-bold">{note.title}</h2>
            <p className="mt-1 line-clamp-2 text-sm leading-5 text-[rgb(var(--muted))]">{note.content}</p>
          </div>
        </div>
        <div className="flex shrink-0 gap-1 text-[rgb(var(--muted))]">
          {note.isPinned ? <Pin size={16} /> : null}
          {note.isFavorite ? <Heart size={16} /> : null}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between text-xs font-semibold text-[rgb(var(--muted))]">
        <span>{note.folder}</span>
        <span>{note.updatedAt}</span>
      </div>
    </Link>
  );
}

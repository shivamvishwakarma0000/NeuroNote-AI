import Link from "next/link";
import { FileUp, Mic, NotebookPen, Paintbrush, Plus, Search } from "lucide-react";
import { FloatingAIButton } from "@/components/ai/FloatingAIButton";
import { MobileShell } from "@/components/layout/MobileShell";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { NoteCard } from "@/components/notes/NoteCard";
import { sampleNotes } from "@/lib/sample-data";

const quickActions = [
  { href: "/notes", label: "New Note", icon: Plus, color: "bg-cobalt" },
  { href: "/draw", label: "Draw", icon: Paintbrush, color: "bg-mint" },
  { href: "/notes", label: "Voice", icon: Mic, color: "bg-coral" },
  { href: "/notes", label: "PDF", icon: FileUp, color: "bg-amber" },
];

export default function HomePage() {
  return (
    <MobileShell title="Home" action={<ThemeToggle />}>
      <section className="mb-4 rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-4 shadow-sm">
        <div className="flex items-center gap-2 rounded-lg bg-[rgb(var(--surface-muted))] px-3">
          <Search size={18} className="text-[rgb(var(--muted))]" />
          <input
            className="h-12 w-full bg-transparent text-sm outline-none"
            placeholder="Search notes, drawings, PDFs"
            aria-label="Universal search"
          />
        </div>
      </section>

      <section className="mb-5 grid grid-cols-4 gap-2">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.label}
              href={action.href}
              className="touch-target rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-2 text-center shadow-sm"
            >
              <span className={`mx-auto flex h-10 w-10 items-center justify-center rounded-lg ${action.color} text-white`}>
                <Icon size={20} />
              </span>
              <span className="mt-2 block text-xs font-bold">{action.label}</span>
            </Link>
          );
        })}
      </section>

      <section className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold">Pinned</h2>
        <Link href="/notes" className="text-sm font-bold text-[rgb(var(--primary))]">
          View all
        </Link>
      </section>

      <div className="grid gap-3 md:grid-cols-2">
        {sampleNotes.map((note) => (
          <NoteCard key={note.id} note={note} />
        ))}
      </div>

      <Link
        href="/notes"
        className="fixed bottom-24 left-4 z-20 flex h-14 w-14 items-center justify-center rounded-full bg-[rgb(var(--surface))] text-[rgb(var(--primary))] shadow-soft ring-1 ring-[rgb(var(--border))] transition active:scale-95 md:left-[calc(50%-30rem)]"
        aria-label="Create note"
      >
        <NotebookPen size={24} />
      </Link>
      <FloatingAIButton />
    </MobileShell>
  );
}

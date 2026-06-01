import { FloatingAIButton } from "@/components/ai/FloatingAIButton";
import { MobileShell } from "@/components/layout/MobileShell";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { NoteEditor } from "@/components/notes/NoteEditor";

export default function NotesPage() {
  return (
    <MobileShell title="Notes" action={<ThemeToggle />}>
      <NoteEditor />
      <FloatingAIButton />
    </MobileShell>
  );
}

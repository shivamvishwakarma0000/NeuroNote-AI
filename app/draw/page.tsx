import { FloatingAIButton } from "@/components/ai/FloatingAIButton";
import { DrawingCanvas } from "@/components/drawing/DrawingCanvas";
import { MobileShell } from "@/components/layout/MobileShell";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export default function DrawPage() {
  return (
    <MobileShell title="Draw" action={<ThemeToggle />}>
      <DrawingCanvas />
      <FloatingAIButton />
    </MobileShell>
  );
}

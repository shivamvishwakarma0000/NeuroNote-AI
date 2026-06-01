import { AIChatPanel } from "@/components/ai/AIChatPanel";
import { MobileShell } from "@/components/layout/MobileShell";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export default function AIPage() {
  return (
    <MobileShell title="AI" action={<ThemeToggle />}>
      <AIChatPanel />
    </MobileShell>
  );
}

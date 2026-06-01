import type { AiAction } from "@/types/note";

const actions: AiAction[] = ["Explain", "Solve", "Summarize", "Translate", "Rewrite", "Simplify"];

type SmartSelectionMenuProps = {
  compact?: boolean;
};

export function SmartSelectionMenu({ compact = false }: SmartSelectionMenuProps) {
  return (
    <div className={`flex gap-2 overflow-x-auto pr-20 no-scrollbar ${compact ? "py-1" : "py-2"}`}>
      {actions.map((action) => (
        <button
          key={action}
          className="touch-target shrink-0 rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] px-3 text-sm font-semibold text-[rgb(var(--text))] shadow-sm"
        >
          {action}
        </button>
      ))}
    </div>
  );
}

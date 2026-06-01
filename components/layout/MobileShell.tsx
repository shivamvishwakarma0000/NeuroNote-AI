import type { ReactNode } from "react";
import { BottomNav } from "@/components/layout/BottomNav";

type MobileShellProps = {
  title: string;
  action?: ReactNode;
  children: ReactNode;
};

export function MobileShell({ title, action, children }: MobileShellProps) {
  return (
    <main className="min-h-dvh bg-[rgb(var(--background))]">
      <div className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col">
        <header className="sticky top-0 z-20 border-b border-[rgb(var(--border))] bg-[rgb(var(--background))]/92 px-4 pb-3 pt-[max(0.85rem,env(safe-area-inset-top))] backdrop-blur">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase text-[rgb(var(--muted))]">NeuroNote AI</p>
              <h1 className="text-xl font-bold tracking-normal">{title}</h1>
            </div>
            {action}
          </div>
        </header>
        <div className="flex-1 px-4 pb-24 pt-4 md:px-6">{children}</div>
        <BottomNav />
      </div>
    </main>
  );
}

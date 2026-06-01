"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot, Home, NotebookPen, Paintbrush, UserRound } from "lucide-react";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/notes", label: "Notes", icon: NotebookPen },
  { href: "/draw", label: "Draw", icon: Paintbrush },
  { href: "/ai", label: "AI", icon: Bot },
  { href: "/profile", label: "Profile", icon: UserRound },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-[rgb(var(--border))] bg-[rgb(var(--surface))]/94 px-2 pb-[max(0.4rem,env(safe-area-inset-bottom))] pt-2 shadow-soft backdrop-blur md:left-1/2 md:max-w-5xl md:-translate-x-1/2">
      <div className="grid grid-cols-5 gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`touch-target flex flex-col items-center justify-center rounded-lg px-1 py-1.5 text-[11px] font-semibold transition ${
                active
                  ? "bg-[rgb(var(--primary))] text-[rgb(var(--primary-contrast))]"
                  : "text-[rgb(var(--muted))] hover:bg-[rgb(var(--surface-muted))]"
              }`}
              aria-current={active ? "page" : undefined}
            >
              <Icon size={20} strokeWidth={2.4} />
              <span className="mt-0.5">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

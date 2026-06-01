"use client";

import Link from "next/link";
import { Bot } from "lucide-react";

export function FloatingAIButton() {
  return (
    <Link
      href="/ai"
      aria-label="Open AI assistant"
      className="fixed bottom-24 right-4 z-20 flex h-14 w-14 items-center justify-center rounded-full bg-[rgb(var(--primary))] text-[rgb(var(--primary-contrast))] shadow-soft transition active:scale-95 md:right-[calc(50%-30rem)]"
    >
      <Bot size={24} />
    </Link>
  );
}

"use client";

import { useState } from "react";
import { Bot, Send, Sparkles } from "lucide-react";
import { SmartSelectionMenu } from "@/components/ai/SmartSelectionMenu";

const starters = [
  "Explain selected text",
  "Solve x^2 + 5x + 6 = 0",
  "Summarize current note",
  "Simplify this paragraph",
];

export function AIChatPanel() {
  const [message, setMessage] = useState("");

  return (
    <section className="grid min-h-[68dvh] grid-rows-[auto_1fr_auto] rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] shadow-sm">
      <div className="border-b border-[rgb(var(--border))] p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[rgb(var(--primary))] text-[rgb(var(--primary-contrast))]">
            <Bot size={22} />
          </div>
          <div>
            <h2 className="font-bold">AI Assistant</h2>
            <p className="text-sm text-[rgb(var(--muted))]">Context-aware help for notes, math, PDFs, and OCR.</p>
          </div>
        </div>
      </div>

      <div className="space-y-4 p-4">
        <div className="max-w-[86%] rounded-lg bg-[rgb(var(--surface-muted))] p-3">
          <p className="text-sm leading-6">
            Select content in a note or paste a question here. I can explain, solve, summarize, translate, rewrite, or
            simplify it.
          </p>
        </div>
        <SmartSelectionMenu />
        <div className="grid gap-2">
          {starters.map((starter) => (
            <button
              key={starter}
              onClick={() => setMessage(starter)}
              className="touch-target rounded-lg border border-[rgb(var(--border))] px-3 text-left text-sm font-semibold"
            >
              <Sparkles size={16} className="mr-2 inline text-[rgb(var(--primary))]" />
              {starter}
            </button>
          ))}
        </div>
      </div>

      <form className="grid grid-cols-[1fr_auto] gap-2 border-t border-[rgb(var(--border))] p-3">
        <input
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className="min-h-11 rounded-lg border border-[rgb(var(--border))] bg-transparent px-3 outline-none focus:border-[rgb(var(--primary))]"
          placeholder="Ask about your note..."
          aria-label="AI message"
        />
        <button
          type="button"
          className="touch-target rounded-lg bg-[rgb(var(--primary))] px-4 text-[rgb(var(--primary-contrast))]"
          aria-label="Send"
        >
          <Send size={20} />
        </button>
      </form>
    </section>
  );
}

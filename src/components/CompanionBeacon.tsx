"use client";

import { useState } from "react";
import { HelpCircle, X } from "lucide-react";

export function CompanionBeacon() {
  const [isOpen, setIsOpen] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);

  const tips = [
    "Press Ctrl+K or Command+K to search for a tool.",
    "Search by tool name, category, or keyword.",
    "Use the category buttons on the home page to narrow the list.",
  ];

  const closeTips = () => {
    setIsOpen(false);
    setTipIndex((index) => (index + 1) % tips.length);
  };

  return (
    <aside aria-label="Tool tips" className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {isOpen && (
        <section
          id="companion-tips"
          aria-label="Tool tip"
          className="mb-3 w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-slate-700 bg-slate-900 p-4"
        >
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-100">Tips</h2>
            <button
              type="button"
              onClick={closeTips}
              aria-label="Close tips"
              className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="text-sm leading-relaxed text-slate-300">{tips[tipIndex]}</p>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={isOpen ? "companion-tips" : undefined}
        aria-label={isOpen ? "Close tips" : "Open tips"}
        className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm text-slate-100 hover:border-slate-500"
      >
        <HelpCircle className="h-4 w-4 text-cyan-400" />
        <span>Tips</span>
      </button>
    </aside>
  );
}

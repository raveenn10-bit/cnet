"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-white/70 transition hover:border-gold hover:text-gold"
      aria-label="Back to top"
    >
      Back to top <ArrowUp className="h-3.5 w-3.5" />
    </button>
  );
}

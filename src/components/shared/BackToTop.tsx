"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop({ className = "" }: { className?: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className={`fixed bottom-16 right-4 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white/90 text-neutral-800 shadow-md backdrop-blur transition hover:bg-neutral-900 hover:text-white ${className}`}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}

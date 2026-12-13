"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Monitor,
  Tablet,
  Smartphone,
  EyeOff,
  Eye,
} from "lucide-react";
import { THEMES } from "@/config/themes";
import type { ThemeId } from "@/types";

export type ViewportMode = "desktop" | "tablet" | "mobile";

interface PreviewToolbarProps {
  themeId: ThemeId;
  viewport: ViewportMode;
  onViewportChange: (mode: ViewportMode) => void;
}

export function PreviewToolbar({
  themeId,
  viewport,
  onViewportChange,
}: PreviewToolbarProps) {
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();

  const currentIndex = THEMES.findIndex((t) => t.id === themeId);
  const currentTheme = THEMES[currentIndex] ?? THEMES[0];
  const prevTheme = THEMES[(currentIndex - 1 + THEMES.length) % THEMES.length];
  const nextTheme = THEMES[(currentIndex + 1) % THEMES.length];

  // Preserve sub-route when switching themes (e.g. /theme-1/about -> /theme-2/about)
  const subPath = pathname.replace(new RegExp(`^/${themeId}`), "") || "";

  if (hidden) {
    return (
      <button
        type="button"
        onClick={() => setHidden(false)}
        aria-label="Show theme preview toolbar"
        className="fixed bottom-4 right-4 z-50 flex items-center gap-1.5 rounded-full bg-neutral-900/90 px-3 py-2 text-xs font-medium text-white shadow-lg backdrop-blur-md transition hover:bg-neutral-800"
      >
        <Eye className="h-3.5 w-3.5" />
        <span>Preview Controls</span>
      </button>
    );
  }

  return (
    <aside
      aria-label="Theme preview controls"
      className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-neutral-700/60 bg-neutral-950/92 px-3 py-1.5 text-xs text-neutral-100 shadow-2xl backdrop-blur-md max-w-[95vw] overflow-x-auto"
    >
      <Link
        href="/"
        className="flex items-center gap-1.5 rounded-full px-2.5 py-1 font-medium text-neutral-200 transition hover:bg-neutral-800 whitespace-nowrap"
        title="Back to Theme Showcase"
      >
        <LayoutGrid className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Showcase</span>
      </Link>

      <span className="h-4 w-px bg-neutral-700" aria-hidden="true" />

      <Link
        href={`/${prevTheme.id}${subPath}`}
        className="rounded-full p-1 text-neutral-300 transition hover:bg-neutral-800 hover:text-white"
        aria-label={`Previous theme: ${prevTheme.name}`}
        title={`Previous: ${prevTheme.name}`}
      >
        <ChevronLeft className="h-4 w-4" />
      </Link>

      <div className="px-2 text-center whitespace-nowrap">
        <span className="font-mono text-[10px] text-neutral-400 mr-1.5">
          {currentTheme.number}/07
        </span>
        <span className="font-semibold text-white">{currentTheme.name}</span>
      </div>

      <Link
        href={`/${nextTheme.id}${subPath}`}
        className="rounded-full p-1 text-neutral-300 transition hover:bg-neutral-800 hover:text-white"
        aria-label={`Next theme: ${nextTheme.name}`}
        title={`Next: ${nextTheme.name}`}
      >
        <ChevronRight className="h-4 w-4" />
      </Link>

      <span className="hidden md:inline-block h-4 w-px bg-neutral-700" aria-hidden="true" />

      <div className="hidden md:flex items-center gap-0.5 rounded-full bg-neutral-900 p-0.5">
        <button
          type="button"
          onClick={() => onViewportChange("desktop")}
          aria-label="Desktop preview"
          title="Desktop preview"
          className={`rounded-full p-1.5 transition ${
            viewport === "desktop"
              ? "bg-neutral-700 text-white"
              : "text-neutral-400 hover:text-white"
          }`}
        >
          <Monitor className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onViewportChange("tablet")}
          aria-label="Tablet preview"
          title="Tablet preview (768px)"
          className={`rounded-full p-1.5 transition ${
            viewport === "tablet"
              ? "bg-neutral-700 text-white"
              : "text-neutral-400 hover:text-white"
          }`}
        >
          <Tablet className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onViewportChange("mobile")}
          aria-label="Mobile preview"
          title="Mobile preview (390px)"
          className={`rounded-full p-1.5 transition ${
            viewport === "mobile"
              ? "bg-neutral-700 text-white"
              : "text-neutral-400 hover:text-white"
          }`}
        >
          <Smartphone className="h-3.5 w-3.5" />
        </button>
      </div>

      <span className="h-4 w-px bg-neutral-700" aria-hidden="true" />

      <button
        type="button"
        onClick={() => setHidden(true)}
        aria-label="Hide toolbar (Presentation mode)"
        title="Presentation mode (Hide toolbar)"
        className="flex items-center gap-1 rounded-full px-2 py-1 text-neutral-300 transition hover:bg-neutral-800 hover:text-white whitespace-nowrap"
      >
        <EyeOff className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Hide</span>
      </button>
    </aside>
  );
}

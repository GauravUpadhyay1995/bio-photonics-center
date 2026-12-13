"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Columns2,
  Heart,
  Monitor,
  Smartphone,
  Sparkles,
  Check,
  Info,
} from "lucide-react";
import { THEMES } from "@/config/themes";
import type { ThemeDefinition, ThemeId } from "@/types";

const STORAGE_KEY = "cbos-theme-favorites-v1";
const EMPTY_FAVORITES: ThemeId[] = [];
let cachedRaw: string | null = null;
let cachedParsed: ThemeId[] = EMPTY_FAVORITES;

function getFavoritesSnapshot(): ThemeId[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_FAVORITES;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw) as ThemeId[];
    cachedParsed = Array.isArray(parsed) ? parsed : EMPTY_FAVORITES;
    return cachedParsed;
  } catch {
    return EMPTY_FAVORITES;
  }
}

function subscribeFavorites(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("cbos-favorites-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("cbos-favorites-change", callback);
  };
}

export function ShowcasePortal() {
  const favorites = useSyncExternalStore(
    subscribeFavorites,
    getFavoritesSnapshot,
    () => EMPTY_FAVORITES
  );
  const [category, setCategory] = useState<"all" | "institutional" | "modern" | "editorial" | "favorites">("all");
  const [previewMode, setPreviewMode] = useState<Record<string, "desktop" | "mobile">>({});
  const [compareIds, setCompareIds] = useState<ThemeId[]>(["theme-1", "theme-2"]);
  const [showCompare, setShowCompare] = useState(false);

  const toggleFavorite = (id: ThemeId) => {
    const next = favorites.includes(id)
      ? favorites.filter((item) => item !== id)
      : [...favorites, id];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event("cbos-favorites-change"));
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  const toggleCompareId = (id: ThemeId) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((x) => x !== id) : prev;
      }
      return prev.length >= 2 ? [prev[1], id] : [...prev, id];
    });
  };

  const filteredThemes = THEMES.filter((t) => {
    if (category === "all") return true;
    if (category === "favorites") return favorites.includes(t.id);
    return t.category === category;
  });

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* Neutral, museum-grade showcase header */}
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700">
                <Sparkles className="h-3.5 w-3.5 text-neutral-600" />
                <span>Client Design Evaluation Portal • 7 Independent Static Concepts</span>
              </div>
              <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
                Biophotonics Centre — Website Design Concepts
              </h1>
              <p className="mt-3 text-base text-neutral-600 leading-relaxed">
                Explore seven distinct design directions for the future Biophotonics Centre website.
                Each concept features its own navigation architecture, typography, color system, and layout composition using shared illustrative demonstration content.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowCompare((v) => !v)}
                className={`inline-flex items-center gap-2 rounded-md border px-4 py-2.5 text-sm font-medium transition ${
                  showCompare
                    ? "border-neutral-900 bg-neutral-900 text-white"
                    : "border-neutral-300 bg-white text-neutral-800 hover:bg-neutral-100"
                }`}
              >
                <Columns2 className="h-4 w-4" />
                <span>{showCompare ? "Close Comparison View" : "Side-by-Side Compare"}</span>
              </button>
            </div>
          </div>

          {/* LocalStorage notice + filter bar */}
          <div className="mt-8 flex flex-col gap-4 border-t border-neutral-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {[
                { key: "all", label: "All Concepts (7)" },
                { key: "institutional", label: "Institutional" },
                { key: "modern", label: "Modern & Technical" },
                { key: "editorial", label: "Editorial & Storytelling" },
                { key: "favorites", label: `Favorites (${favorites.length})` },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setCategory(tab.key as typeof category)}
                  className={`rounded-md px-3.5 py-1.5 text-sm font-medium transition ${
                    category === tab.key
                      ? "bg-neutral-900 text-white"
                      : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <p className="flex items-center gap-1.5 text-xs text-neutral-500">
              <Info className="h-3.5 w-3.5 shrink-0" />
              <span>Favorite preferences are stored locally in your current browser only.</span>
            </p>
          </div>
        </div>
      </header>

      {/* Side-by-Side Comparison Drawer/Panel */}
      {showCompare && (
        <section className="border-b border-neutral-200 bg-neutral-100/80 py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-neutral-900">
                  Side-by-Side Live Comparison
                </h2>
                <p className="text-xs text-neutral-600">
                  Select any two themes below to compare their live rendered homepages side by side.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {THEMES.map((t) => {
                  const active = compareIds.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => toggleCompareId(t.id)}
                      className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-medium border transition ${
                        active
                          ? "border-neutral-900 bg-neutral-900 text-white"
                          : "border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50"
                      }`}
                    >
                      {active && <Check className="h-3 w-3" />}
                      <span>{t.number}. {t.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {compareIds.map((cid) => {
                const theme = THEMES.find((t) => t.id === cid);
                if (!theme) return null;
                return (
                  <div
                    key={cid}
                    className="overflow-hidden rounded-lg border border-neutral-300 bg-white shadow-sm"
                  >
                    <div className="flex items-center justify-between border-b border-neutral-200 bg-neutral-50 px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-neutral-500">
                          {theme.number}
                        </span>
                        <span className="text-sm font-semibold text-neutral-900">
                          {theme.name}
                        </span>
                      </div>
                      <Link
                        href={`/${theme.id}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-neutral-700 hover:text-neutral-950"
                      >
                        Open Fullscreen <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                    <iframe
                      title={`${theme.name} live comparison`}
                      src={`/${theme.id}`}
                      className="h-[460px] w-full bg-white"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Main 7-Theme Grid */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {filteredThemes.length === 0 ? (
          <div className="rounded-lg border border-dashed border-neutral-300 bg-white p-12 text-center">
            <p className="text-sm font-medium text-neutral-700">
              No themes marked as favorite yet. Click the heart icon on any theme card to shortlist it.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
            {filteredThemes.map((theme) => {
              const isFav = favorites.includes(theme.id);
              const mode = previewMode[theme.id] ?? "desktop";
              return (
                <ThemeCard
                  key={theme.id}
                  theme={theme}
                  isFav={isFav}
                  mode={mode}
                  onToggleFav={() => toggleFavorite(theme.id)}
                  onModeChange={(nextMode) =>
                    setPreviewMode((prev) => ({ ...prev, [theme.id]: nextMode }))
                  }
                />
              );
            })}
          </div>
        )}
      </main>

      <footer className="border-t border-neutral-200 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-neutral-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            Biophotonics Centre — Frontend Theme Demonstration Portal (All data is illustrative).
          </p>
          <p>Built with Next.js 16, React, TypeScript, Tailwind CSS v4 &amp; Framer Motion.</p>
        </div>
      </footer>
    </div>
  );
}

function ThemeCard({
  theme,
  isFav,
  mode,
  onToggleFav,
  onModeChange,
}: {
  theme: ThemeDefinition;
  isFav: boolean;
  mode: "desktop" | "mobile";
  onToggleFav: () => void;
  onModeChange: (m: "desktop" | "mobile") => void;
}) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-xs transition hover:border-neutral-300 hover:shadow-md">
      {/* Interactive Desktop / Mobile Miniature Preview */}
      <div className="relative border-b border-neutral-200 bg-neutral-100 p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-xs font-semibold text-neutral-600">
            THEME {theme.number}
          </span>
          <div className="flex items-center gap-1.5">
            <div className="flex rounded border border-neutral-300 bg-white p-0.5">
              <button
                type="button"
                onClick={() => onModeChange("desktop")}
                aria-label={`${theme.name} desktop preview`}
                className={`rounded px-1.5 py-1 transition ${
                  mode === "desktop"
                    ? "bg-neutral-900 text-white"
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onModeChange("mobile")}
                aria-label={`${theme.name} mobile preview`}
                className={`rounded px-1.5 py-1 transition ${
                  mode === "mobile"
                    ? "bg-neutral-900 text-white"
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={onToggleFav}
              aria-label={isFav ? `Remove ${theme.name} from favorites` : `Mark ${theme.name} as favorite`}
              className={`rounded border p-1.5 transition ${
                isFav
                  ? "border-rose-200 bg-rose-50 text-rose-600"
                  : "border-neutral-300 bg-white text-neutral-500 hover:text-rose-600"
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isFav ? "fill-rose-600" : ""}`} />
            </button>
          </div>
        </div>

        {/* Visual miniature mockup */}
        <div className="flex h-44 items-center justify-center">
          <div
            className={`overflow-hidden rounded border border-neutral-300/80 shadow-sm transition-all duration-300 ${
              mode === "mobile" ? "w-28 h-44" : "w-full h-40"
            }`}
            style={{ backgroundColor: theme.previewBg, color: theme.previewText }}
          >
            {/* Mini nav bar */}
            <div
              className="flex items-center justify-between px-3 py-2 border-b"
              style={{ borderColor: `${theme.previewText}20` }}
            >
              <div className="flex items-center gap-1.5">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: theme.previewAccent }}
                />
                <span className="text-[9px] font-semibold tracking-wide uppercase opacity-90">
                  CBOS
                </span>
              </div>
              {mode === "desktop" && (
                <div className="flex gap-2 opacity-70">
                  <span className="h-1.5 w-6 rounded bg-current" />
                  <span className="h-1.5 w-6 rounded bg-current" />
                  <span className="h-1.5 w-6 rounded bg-current" />
                </div>
              )}
            </div>

            {/* Mini hero */}
            <div className="p-3.5 flex flex-col justify-between h-[calc(100%-28px)]">
              <div>
                <div
                  className="mb-1.5 inline-block h-1 w-8 rounded"
                  style={{ backgroundColor: theme.previewAccent }}
                />
                <div className="text-xs font-bold leading-tight line-clamp-2">
                  {theme.name}
                </div>
                <div className="mt-1 text-[9px] opacity-75 line-clamp-2">
                  {theme.tagline}
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span
                  className="rounded px-2 py-0.5 text-[8px] font-semibold"
                  style={{
                    backgroundColor: theme.previewAccent,
                    color: theme.id === "theme-2" || theme.id === "theme-7" ? "#020617" : "#FFFFFF",
                  }}
                >
                  Explore
                </span>
                <span className="text-[8px] opacity-60">{theme.typography}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-neutral-950">{theme.name}</h2>
            <p className="text-xs font-medium text-neutral-500">{theme.tagline}</p>
          </div>
        </div>

        <p className="mt-3 flex-1 text-sm text-neutral-600 leading-relaxed">
          {theme.description}
        </p>

        {/* Palette Swatches */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-neutral-100 pt-4">
          {theme.palette.map((c) => (
            <div
              key={c.hex}
              className="flex items-center gap-1.5 rounded border border-neutral-200 bg-neutral-50 px-2 py-1"
              title={`${c.name}: ${c.hex}`}
            >
              <span
                className="h-3 w-3 rounded-full border border-neutral-300"
                style={{ backgroundColor: c.hex }}
              />
              <span className="font-mono text-[10px] text-neutral-700">{c.hex}</span>
            </div>
          ))}
        </div>

        {/* Design Direction Tags */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {theme.designDirection.map((tag) => (
            <span
              key={tag}
              className="rounded bg-neutral-100 px-2 py-0.5 text-[11px] font-medium text-neutral-700"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-neutral-100 pt-4">
          <Link
            href={`/${theme.id}`}
            className="inline-flex items-center justify-center rounded-md border border-neutral-300 bg-white px-3 py-2 text-xs font-semibold text-neutral-800 transition hover:bg-neutral-100"
          >
            Explore Theme
          </Link>
          <Link
            href={`/${theme.id}`}
            target="_blank"
            className="inline-flex items-center justify-center gap-1 rounded-md bg-neutral-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-neutral-800"
          >
            <span>Open Full Website</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

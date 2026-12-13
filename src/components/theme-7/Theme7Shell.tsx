"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, Compass } from "lucide-react";
import { getThemeNavigation } from "@/config/navigation";
import { CENTRE_INFO } from "@/data";
import { ThemeShellFrame } from "@/components/shared/ThemeShellFrame";

export function Theme7Shell({ children }: { children: React.ReactNode }) {
  const basePath = "/theme-7";
  const nav = getThemeNavigation(basePath);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <ThemeShellFrame themeId="theme-7">
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#111827] font-[var(--font-manrope)]">
        {/* Cinematic Dark Header */}
        <header className="sticky top-0 z-40 border-b border-slate-800 bg-[#111827]/95 text-white backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <Link href={basePath} className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#0369A1] text-[#38BDF8]">
                <Compass className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-bold tracking-wide uppercase">
                  Biophotonics Centre
                </div>
                <div className="text-[10px] text-[#38BDF8]">
                  Immersive Science &amp; Discovery
                </div>
              </div>
            </Link>

            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-2">
              {nav.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-slate-200 hover:text-[#38BDF8] transition"
                  >
                    <span>{item.label}</span>
                    {item.children && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
                  </Link>
                  {item.children && openDropdown === item.label && (
                    <div className="absolute left-0 top-full w-64 rounded-md border border-slate-700 bg-[#111827] py-2 shadow-2xl">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-4 py-2 text-xs text-slate-200 hover:bg-slate-800 hover:text-[#38BDF8]"
                        >
                          <div className="font-semibold">{sub.label}</div>
                          {sub.description && (
                            <div className="text-[11px] text-slate-400">{sub.description}</div>
                          )}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden rounded-md border border-slate-700 p-2 text-white"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {mobileOpen && (
            <div className="lg:hidden border-t border-slate-800 bg-[#111827] px-4 py-4 space-y-3">
              {nav.map((item) => (
                <div key={item.label} className="border-b border-slate-800 pb-2">
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-1 text-sm font-semibold text-[#38BDF8]"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="mt-1 pl-3 space-y-1">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className="block py-1 text-xs text-slate-300"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </header>

        <main className="flex-1">{children}</main>

        <footer className="bg-[#111827] text-slate-400 border-t border-slate-800">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 text-xs">
              <div>
                <h3 className="text-base font-bold text-white">{CENTRE_INFO.name}</h3>
                <p className="mt-2 text-slate-400">{CENTRE_INFO.tagline}</p>
              </div>
              <div className="space-y-2">
                <div className="font-semibold text-[#38BDF8]">Explore</div>
                <Link href={`${basePath}/research`} className="block hover:text-white">Research Areas</Link>
                <Link href={`${basePath}/projects`} className="block hover:text-white">Projects</Link>
                <Link href={`${basePath}/laboratories`} className="block hover:text-white">Laboratories</Link>
                <Link href={`${basePath}/gallery`} className="block hover:text-white">Visual Gallery</Link>
              </div>
              <div className="space-y-2">
                <div className="font-semibold text-[#38BDF8]">Connect</div>
                <Link href={`${basePath}/about`} className="block hover:text-white">About Us</Link>
                <Link href={`${basePath}/publications`} className="block hover:text-white">Publications</Link>
                <Link href={`${basePath}/events`} className="block hover:text-white">Events</Link>
                <Link href={`${basePath}/contact`} className="block hover:text-white">Contact</Link>
              </div>
            </div>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs">
              <span>Theme 07: Immersive Science • Illustrative Demo</span>
              <Link href="/" className="text-[#38BDF8] hover:underline">
                ← Return to Theme Showcase
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </ThemeShellFrame>
  );
}

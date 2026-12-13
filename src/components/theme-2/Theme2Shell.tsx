"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, Zap } from "lucide-react";
import { getThemeNavigation } from "@/config/navigation";
import { CENTRE_INFO } from "@/data";
import { ThemeShellFrame } from "@/components/shared/ThemeShellFrame";

export function Theme2Shell({ children }: { children: React.ReactNode }) {
  const basePath = "/theme-2";
  const nav = getThemeNavigation(basePath);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <ThemeShellFrame themeId="theme-2">
      <div className="min-h-screen flex flex-col bg-[#020617] text-slate-100 font-sans">
        {/* Announcement Strip */}
        <div className="border-b border-cyan-500/20 bg-[#0F172A] px-4 py-2 text-xs text-cyan-200">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <div className="flex items-center gap-2 truncate">
              <span className="h-2 w-2 rounded-full bg-[#22D3EE] animate-pulse shrink-0" />
              <span className="truncate font-mono text-[11px]">{CENTRE_INFO.announcement}</span>
            </div>
            <Link href={`${basePath}/technologies`} className="hidden sm:inline font-mono text-[11px] text-[#818CF8] hover:text-[#22D3EE] shrink-0">
              TRL_PIPELINE →
            </Link>
          </div>
        </div>

        {/* Sleek Dark Telemetry Header */}
        <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#020617]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
            <Link href={basePath} className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-md border border-cyan-400/40 bg-cyan-500/10 text-[#22D3EE]">
                <Zap className="h-4 w-4" />
              </div>
              <div>
                <div className="font-[var(--font-space-grotesk)] text-base font-bold tracking-tight text-white">
                  CBOS // PHOTONICS
                </div>
                <div className="font-mono text-[10px] text-slate-400">
                  OPTICAL_SCIENCES_CENTRE
                </div>
              </div>
            </Link>

            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
              {nav.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 rounded-md px-3 py-2 font-[var(--font-space-grotesk)] text-sm font-medium text-slate-300 hover:bg-slate-800/60 hover:text-[#22D3EE] transition"
                  >
                    <span>{item.label}</span>
                    {item.children && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
                  </Link>
                  {item.children && openDropdown === item.label && (
                    <div className="absolute left-0 top-full w-64 rounded-md border border-slate-800 bg-[#0F172A] py-2 shadow-2xl">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-4 py-2 text-xs text-slate-300 hover:bg-slate-800 hover:text-[#22D3EE]"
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
              <Link
                href={`${basePath}/laboratories`}
                className="ml-3 rounded-md bg-[#22D3EE] px-4 py-2 font-[var(--font-space-grotesk)] text-xs font-bold text-[#020617] hover:bg-[#67E8F9] transition"
              >
                Core Labs
              </Link>
            </nav>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden rounded-md border border-slate-700 p-2 text-slate-200"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {mobileOpen && (
            <div className="lg:hidden border-t border-slate-800 bg-[#0F172A] px-4 py-4 space-y-3">
              {nav.map((item) => (
                <div key={item.label} className="border-b border-slate-800 pb-2">
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-1 text-sm font-semibold text-[#22D3EE]"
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

        {/* Dark Technical Footer */}
        <footer className="border-t border-slate-800 bg-[#020617] text-slate-400">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div>
                <div className="font-[var(--font-space-grotesk)] text-base font-bold text-white">
                  {CENTRE_INFO.name}
                </div>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  {CENTRE_INFO.tagline}. Illustrative dark-optics frontend demonstration.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="space-y-2">
                  <div className="font-mono text-[10px] uppercase text-[#22D3EE]">Research</div>
                  <Link href={`${basePath}/research`} className="block hover:text-white">Areas</Link>
                  <Link href={`${basePath}/projects`} className="block hover:text-white">Projects</Link>
                  <Link href={`${basePath}/publications`} className="block hover:text-white">Publications</Link>
                  <Link href={`${basePath}/patents`} className="block hover:text-white">Patents</Link>
                </div>
                <div className="space-y-2">
                  <div className="font-mono text-[10px] uppercase text-[#818CF8]">Centre</div>
                  <Link href={`${basePath}/about`} className="block hover:text-white">About</Link>
                  <Link href={`${basePath}/laboratories`} className="block hover:text-white">Laboratories</Link>
                  <Link href={`${basePath}/team`} className="block hover:text-white">Team</Link>
                  <Link href={`${basePath}/contact`} className="block hover:text-white">Contact</Link>
                </div>
              </div>
              <div className="rounded-md border border-slate-800 bg-[#0F172A] p-4 text-xs">
                <div className="font-mono text-[10px] text-[#22D3EE]">OPTICAL_CAMPUS</div>
                <p className="mt-1 text-slate-300">{CENTRE_INFO.location}</p>
                <p className="mt-1 font-mono text-slate-400">{CENTRE_INFO.email}</p>
              </div>
            </div>
            <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs sm:flex-row">
              <span>Theme 02: Future of Photonics • Illustrative Demo</span>
              <Link href="/" className="font-mono text-[#22D3EE] hover:underline">
                ← Back to Theme Showcase
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </ThemeShellFrame>
  );
}

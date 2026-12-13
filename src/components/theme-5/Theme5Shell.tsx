"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, Sparkles } from "lucide-react";
import { getThemeNavigation } from "@/config/navigation";
import { CENTRE_INFO } from "@/data";
import { ThemeShellFrame } from "@/components/shared/ThemeShellFrame";

export function Theme5Shell({ children }: { children: React.ReactNode }) {
  const basePath = "/theme-5";
  const nav = getThemeNavigation(basePath);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <ThemeShellFrame themeId="theme-5">
      <div className="min-h-screen flex flex-col bg-[#F5F3FF] text-slate-900 font-[var(--font-plus-jakarta)]">
        {/* Spectrum Top Accent Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#312E81] via-[#7C3AED] to-[#22D3EE]" />

        <div className="bg-[#312E81] text-violet-100 text-xs px-4 py-2">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <p className="truncate">{CENTRE_INFO.announcement}</p>
            <Link href={`${basePath}/technologies`} className="hidden sm:inline font-semibold text-[#A78BFA] hover:text-white shrink-0">
              Tech Transfer →
            </Link>
          </div>
        </div>

        <header className="sticky top-0 z-40 border-b border-violet-200/80 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
            <Link href={basePath} className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#312E81] to-[#7C3AED] text-white">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <div className="text-base font-bold text-[#312E81]">Optical Innovation</div>
                <div className="text-[11px] font-medium text-[#7C3AED]">
                  {CENTRE_INFO.shortName} • Photonics &amp; Tech Transfer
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
                    className="inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-violet-50 hover:text-[#7C3AED] transition"
                  >
                    <span>{item.label}</span>
                    {item.children && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
                  </Link>
                  {item.children && openDropdown === item.label && (
                    <div className="absolute left-0 top-full w-64 rounded-lg border border-violet-200 bg-white py-2 shadow-xl">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-4 py-2 text-sm text-slate-700 hover:bg-[#F5F3FF] hover:text-[#312E81]"
                        >
                          <div className="font-medium">{sub.label}</div>
                          {sub.description && (
                            <div className="text-[11px] text-slate-500">{sub.description}</div>
                          )}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                href={`${basePath}/patents`}
                className="ml-2 rounded-lg bg-[#7C3AED] px-4 py-2 text-xs font-semibold text-white hover:bg-[#312E81] transition"
              >
                IP &amp; Patents
              </Link>
            </nav>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden rounded-lg border border-violet-200 p-2 text-[#312E81]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {mobileOpen && (
            <div className="lg:hidden border-t border-violet-200 bg-[#F5F3FF] px-4 py-4 space-y-3">
              {nav.map((item) => (
                <div key={item.label} className="border-b border-violet-200 pb-2">
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-1 text-sm font-semibold text-[#312E81]"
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
                          className="block py-1 text-xs text-slate-600"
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

        <footer className="bg-[#312E81] text-violet-200">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 text-xs">
              <div>
                <h3 className="text-base font-bold text-white">{CENTRE_INFO.name}</h3>
                <p className="mt-2 text-violet-200/80">{CENTRE_INFO.tagline}</p>
              </div>
              <div className="space-y-2">
                <div className="font-semibold text-[#A78BFA]">Innovation</div>
                <Link href={`${basePath}/technologies`} className="block hover:text-white">Technologies &amp; TRL</Link>
                <Link href={`${basePath}/patents`} className="block hover:text-white">Patents &amp; IP</Link>
                <Link href={`${basePath}/research`} className="block hover:text-white">Research Areas</Link>
                <Link href={`${basePath}/projects`} className="block hover:text-white">Projects</Link>
              </div>
              <div className="space-y-2">
                <div className="font-semibold text-[#A78BFA]">Centre</div>
                <Link href={`${basePath}/about`} className="block hover:text-white">About Us</Link>
                <Link href={`${basePath}/laboratories`} className="block hover:text-white">Laboratories</Link>
                <Link href={`${basePath}/team`} className="block hover:text-white">Team</Link>
                <Link href={`${basePath}/contact`} className="block hover:text-white">Contact</Link>
              </div>
            </div>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-indigo-800 pt-6 text-xs">
              <span>Theme 05: Optical Innovation • Illustrative Demo</span>
              <Link href="/" className="text-[#A78BFA] hover:underline">
                ← Return to Theme Showcase
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </ThemeShellFrame>
  );
}

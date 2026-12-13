"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, Landmark } from "lucide-react";
import { getThemeNavigation } from "@/config/navigation";
import { CENTRE_INFO } from "@/data";
import { ThemeShellFrame } from "@/components/shared/ThemeShellFrame";

export function Theme6Shell({ children }: { children: React.ReactNode }) {
  const basePath = "/theme-6";
  const nav = getThemeNavigation(basePath);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <ThemeShellFrame themeId="theme-6">
      <div className="min-h-screen flex flex-col bg-[#FFFBEB] text-stone-900 font-sans">
        {/* Official Gazette / Circular Strip */}
        <div className="bg-[#7F1D1D] text-[#FFFBEB] text-xs border-b-2 border-[#B45309]">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
            <p className="truncate">
              <span className="mr-2 font-bold uppercase tracking-wider text-amber-300">
                Official Circular:
              </span>
              {CENTRE_INFO.announcement}
            </p>
            <Link href={`${basePath}/documents`} className="hidden sm:inline font-semibold text-amber-200 hover:underline shrink-0 ml-4">
              Download Circulars
            </Link>
          </div>
        </div>

        {/* Traditional Institutional Header */}
        <header className="sticky top-0 z-40 border-b border-amber-200 bg-white shadow-xs">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <Link href={basePath} className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#7F1D1D] text-[#FFFBEB] border border-[#B45309]">
                <Landmark className="h-5 w-5" />
              </div>
              <div>
                <div className="font-[var(--font-merriweather)] text-base font-bold text-[#7F1D1D] leading-snug">
                  {CENTRE_INFO.name}
                </div>
                <div className="text-[11px] font-medium text-[#B45309]">
                  Est. {CENTRE_INFO.established} • Institutional Heritage Demo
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
                    className="inline-flex items-center gap-1 px-3 py-2 text-sm font-semibold text-stone-800 hover:text-[#7F1D1D] transition"
                  >
                    <span>{item.label}</span>
                    {item.children && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
                  </Link>
                  {item.children && openDropdown === item.label && (
                    <div className="absolute left-0 top-full w-64 rounded-sm border border-amber-200 bg-white py-2 shadow-lg">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-4 py-2 text-sm text-stone-700 hover:bg-[#FFFBEB] hover:text-[#7F1D1D]"
                        >
                          <div className="font-medium">{sub.label}</div>
                          {sub.description && (
                            <div className="text-[11px] text-stone-500">{sub.description}</div>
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
              className="lg:hidden rounded-sm border border-amber-300 p-2 text-[#7F1D1D]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {mobileOpen && (
            <div className="lg:hidden border-t border-amber-200 bg-[#FFFBEB] px-4 py-4 space-y-3">
              {nav.map((item) => (
                <div key={item.label} className="border-b border-amber-200 pb-2">
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-1 text-sm font-bold text-[#7F1D1D]"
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
                          className="block py-1 text-xs text-stone-700"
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

        <footer className="bg-[#7F1D1D] text-amber-100 border-t-4 border-[#B45309]">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 text-xs">
              <div>
                <h3 className="font-[var(--font-merriweather)] text-base font-bold text-white">
                  {CENTRE_INFO.name}
                </h3>
                <p className="mt-2 text-amber-100/80">{CENTRE_INFO.location}</p>
                <p className="mt-1 text-amber-200">{CENTRE_INFO.phone}</p>
              </div>
              <div className="space-y-2">
                <div className="font-bold uppercase tracking-wider text-amber-300 text-[10px]">Governance &amp; Archives</div>
                <Link href={`${basePath}/about`} className="block hover:text-white">About &amp; Committees</Link>
                <Link href={`${basePath}/documents`} className="block hover:text-white">Official Documents</Link>
                <Link href={`${basePath}/news`} className="block hover:text-white">Notices &amp; Circulars</Link>
                <Link href={`${basePath}/careers`} className="block hover:text-white">Recruitment</Link>
              </div>
              <div className="space-y-2">
                <div className="font-bold uppercase tracking-wider text-amber-300 text-[10px]">Academic Divisions</div>
                <Link href={`${basePath}/research`} className="block hover:text-white">Research Areas</Link>
                <Link href={`${basePath}/publications`} className="block hover:text-white">Publications</Link>
                <Link href={`${basePath}/patents`} className="block hover:text-white">Patents</Link>
                <Link href={`${basePath}/contact`} className="block hover:text-white">Contact</Link>
              </div>
            </div>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-red-800 pt-6 text-xs">
              <span>Theme 06: Institutional Heritage • Illustrative Demo</span>
              <Link href="/" className="text-amber-300 hover:underline">
                ← Return to Theme Showcase
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </ThemeShellFrame>
  );
}

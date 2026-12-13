"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, Activity } from "lucide-react";
import { getThemeNavigation } from "@/config/navigation";
import { CENTRE_INFO } from "@/data";
import { ThemeShellFrame } from "@/components/shared/ThemeShellFrame";

export function Theme3Shell({ children }: { children: React.ReactNode }) {
  const basePath = "/theme-3";
  const nav = getThemeNavigation(basePath);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <ThemeShellFrame themeId="theme-3">
      <div className="min-h-screen flex flex-col bg-white text-slate-900 font-[var(--font-dm-sans)]">
        {/* Soft Mint Clinical Announcement */}
        <div className="bg-[#CCFBF1] text-[#064E3B] text-xs border-b border-teal-200">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
            <p className="font-medium truncate">{CENTRE_INFO.announcement}</p>
            <Link href={`${basePath}/events`} className="hidden sm:inline font-semibold underline shrink-0">
              View Events
            </Link>
          </div>
        </div>

        {/* Clean Biomedical Header */}
        <header className="sticky top-0 z-40 border-b border-teal-100 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
            <Link href={basePath} className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#064E3B] text-[#CCFBF1]">
                <Activity className="h-5 w-5" />
              </div>
              <div>
                <div className="font-[var(--font-manrope)] text-base font-bold text-[#064E3B]">
                  {CENTRE_INFO.shortName} • Biomedical Photonics
                </div>
                <div className="text-[11px] text-[#0D9488] font-medium">
                  Translational Healthcare &amp; Diagnostics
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
                    className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-[#CCFBF1]/60 hover:text-[#064E3B] transition"
                  >
                    <span>{item.label}</span>
                    {item.children && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
                  </Link>
                  {item.children && openDropdown === item.label && (
                    <div className="absolute left-0 top-full w-64 rounded-lg border border-teal-100 bg-white py-2 shadow-lg">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-4 py-2 text-sm text-slate-700 hover:bg-[#F0FDFA] hover:text-[#064E3B]"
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
                href={`${basePath}/contact`}
                className="ml-2 rounded-full bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white hover:bg-[#064E3B] transition"
              >
                Clinical Partnerships
              </Link>
            </nav>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden rounded-lg border border-teal-200 p-2 text-[#064E3B]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {mobileOpen && (
            <div className="lg:hidden border-t border-teal-100 bg-[#F0FDFA] px-4 py-4 space-y-3">
              {nav.map((item) => (
                <div key={item.label} className="border-b border-teal-100 pb-2">
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-1 text-sm font-semibold text-[#064E3B]"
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

        <footer className="bg-[#064E3B] text-teal-100">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
              <div className="md:col-span-2">
                <h3 className="font-[var(--font-manrope)] text-lg font-bold text-white">
                  {CENTRE_INFO.name}
                </h3>
                <p className="mt-2 max-w-md text-xs text-teal-100/80 leading-relaxed">
                  {CENTRE_INFO.vision}
                </p>
              </div>
              <div className="space-y-2 text-xs">
                <div className="font-semibold text-[#CCFBF1]">Clinical &amp; Research</div>
                <Link href={`${basePath}/research`} className="block hover:text-white">Research Areas</Link>
                <Link href={`${basePath}/laboratories`} className="block hover:text-white">Core Laboratories</Link>
                <Link href={`${basePath}/technologies`} className="block hover:text-white">Technologies &amp; TRL</Link>
                <Link href={`${basePath}/publications`} className="block hover:text-white">Publications</Link>
              </div>
              <div className="space-y-2 text-xs">
                <div className="font-semibold text-[#CCFBF1]">Connect</div>
                <Link href={`${basePath}/about`} className="block hover:text-white">About Us</Link>
                <Link href={`${basePath}/team`} className="block hover:text-white">Our Team</Link>
                <Link href={`${basePath}/careers`} className="block hover:text-white">Careers</Link>
                <Link href={`${basePath}/contact`} className="block hover:text-white">Contact</Link>
              </div>
            </div>
            <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-teal-800 pt-6 text-xs text-teal-200 sm:flex-row">
              <span>Theme 03: Biomedical Innovation • Illustrative Demo</span>
              <Link href="/" className="text-[#CCFBF1] hover:underline">
                ← Return to Theme Showcase
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </ThemeShellFrame>
  );
}

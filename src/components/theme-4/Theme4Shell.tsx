"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { getThemeNavigation } from "@/config/navigation";
import { CENTRE_INFO } from "@/data";
import { ThemeShellFrame } from "@/components/shared/ThemeShellFrame";

export function Theme4Shell({ children }: { children: React.ReactNode }) {
  const basePath = "/theme-4";
  const nav = getThemeNavigation(basePath);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <ThemeShellFrame themeId="theme-4">
      <div className="min-h-screen flex flex-col bg-white text-[#171717] font-sans">
        {/* Swiss Hairline Announcement */}
        <div className="border-b border-[#E5E5E5] bg-neutral-50 px-4 py-2 text-[11px] text-neutral-600">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <span className="truncate">{CENTRE_INFO.announcement}</span>
            <Link href={`${basePath}/publications`} className="hidden sm:inline font-medium text-[#2563EB] hover:underline shrink-0 ml-4">
              Publications Index →
            </Link>
          </div>
        </div>

        {/* Minimalist Swiss Header */}
        <header className="sticky top-0 z-40 border-b border-[#E5E5E5] bg-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <Link href={basePath} className="flex items-baseline gap-3">
              <span className="text-base font-bold tracking-tight text-[#171717]">
                CBOS
              </span>
              <span className="hidden sm:inline text-xs text-neutral-500">
                Centre for Biophotonics &amp; Optical Sciences
              </span>
            </Link>

            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
              {nav.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 py-1 text-xs font-medium uppercase tracking-wider text-neutral-700 hover:text-[#2563EB] transition"
                  >
                    <span>{item.label}</span>
                    {item.children && <ChevronDown className="h-3 w-3 opacity-50" />}
                  </Link>
                  {item.children && openDropdown === item.label && (
                    <div className="absolute left-0 top-full w-60 border border-[#E5E5E5] bg-white py-2 shadow-sm">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-4 py-2 text-xs text-neutral-700 hover:bg-neutral-50 hover:text-[#2563EB]"
                        >
                          {sub.label}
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
              className="lg:hidden border border-[#E5E5E5] p-2 text-[#171717]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>

          {mobileOpen && (
            <div className="lg:hidden border-t border-[#E5E5E5] bg-white px-4 py-4 space-y-3">
              {nav.map((item) => (
                <div key={item.label} className="border-b border-[#E5E5E5] pb-2">
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-1 text-xs font-bold uppercase tracking-wider text-[#171717]"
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
                          className="block py-1 text-xs text-neutral-600"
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

        <footer className="border-t border-[#E5E5E5] bg-neutral-50 text-neutral-600">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-4 text-xs">
              <div className="md:col-span-2">
                <div className="font-bold text-[#171717]">{CENTRE_INFO.name}</div>
                <p className="mt-2 max-w-sm text-neutral-500">{CENTRE_INFO.location}</p>
              </div>
              <div className="space-y-1.5">
                <div className="font-semibold text-[#171717] uppercase tracking-wider text-[10px]">Index</div>
                <Link href={`${basePath}/research`} className="block hover:text-[#2563EB]">Research Areas</Link>
                <Link href={`${basePath}/publications`} className="block hover:text-[#2563EB]">Publications</Link>
                <Link href={`${basePath}/projects`} className="block hover:text-[#2563EB]">Projects</Link>
                <Link href={`${basePath}/patents`} className="block hover:text-[#2563EB]">Patents</Link>
              </div>
              <div className="space-y-1.5">
                <div className="font-semibold text-[#171717] uppercase tracking-wider text-[10px]">Institution</div>
                <Link href={`${basePath}/about`} className="block hover:text-[#2563EB]">About</Link>
                <Link href={`${basePath}/team`} className="block hover:text-[#2563EB]">Team</Link>
                <Link href={`${basePath}/documents`} className="block hover:text-[#2563EB]">Documents</Link>
                <Link href={`${basePath}/contact`} className="block hover:text-[#2563EB]">Contact</Link>
              </div>
            </div>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#E5E5E5] pt-6 text-[11px]">
              <span>Theme 04: Minimal Research • Illustrative Demo</span>
              <Link href="/" className="text-[#2563EB] hover:underline">
                ← Return to Theme Showcase
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </ThemeShellFrame>
  );
}

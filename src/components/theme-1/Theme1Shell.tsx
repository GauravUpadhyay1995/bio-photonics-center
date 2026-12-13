"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, Microscope, Mail, MapPin, Phone } from "lucide-react";
import { getThemeNavigation } from "@/config/navigation";
import { CENTRE_INFO } from "@/data";
import { ThemeShellFrame } from "@/components/shared/ThemeShellFrame";

export function Theme1Shell({ children }: { children: React.ReactNode }) {
  const basePath = "/theme-1";
  const nav = getThemeNavigation(basePath);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <ThemeShellFrame themeId="theme-1">
      <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans">
        {/* Announcement & Utility Bar */}
        <div className="bg-[#0B1F3A] text-slate-200 text-xs border-b border-[#B99A54]/40">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-2 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <p className="truncate">
              <span className="mr-2 font-semibold text-[#B99A54]">NOTICE:</span>
              {CENTRE_INFO.announcement}
            </p>
            <div className="hidden md:flex items-center gap-4 shrink-0 text-slate-300">
              <Link href={`${basePath}/documents`} className="hover:text-[#B99A54] transition">
                Documents
              </Link>
              <Link href={`${basePath}/careers`} className="hover:text-[#B99A54] transition">
                Careers
              </Link>
              <Link href={`${basePath}/contact`} className="hover:text-[#B99A54] transition">
                Directory
              </Link>
            </div>
          </div>
        </div>

        {/* Formal Institutional Header */}
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <Link href={basePath} className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#0B1F3A] text-[#B99A54] border border-[#B99A54]/60">
                <Microscope className="h-5 w-5" />
              </div>
              <div>
                <div className="font-[var(--font-playfair)] text-lg font-bold tracking-tight text-[#0B1F3A] leading-tight">
                  {CENTRE_INFO.name}
                </div>
                <div className="text-[11px] uppercase tracking-widest text-slate-500">
                  Academic Excellence • Illustrative Portal
                </div>
              </div>
            </Link>

            {/* Desktop Dropdown Nav */}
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
                    className="inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium text-[#0B1F3A] hover:text-[#9A7B38] transition"
                  >
                    <span>{item.label}</span>
                    {item.children && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
                  </Link>
                  {item.children && openDropdown === item.label && (
                    <div className="absolute left-0 top-full w-64 rounded-sm border border-slate-200 bg-white py-2 shadow-lg">
                      <div className="h-0.5 w-full bg-[#B99A54] -mt-2 mb-2" />
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-4 py-2 text-sm text-slate-700 hover:bg-[#F1F5F9] hover:text-[#0B1F3A]"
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
                className="ml-3 rounded-sm bg-[#0B1F3A] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white border border-[#B99A54] hover:bg-[#14335C] transition"
              >
                Partner With Us
              </Link>
            </nav>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden rounded-sm border border-slate-300 p-2 text-[#0B1F3A]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {mobileOpen && (
            <div className="lg:hidden border-t border-slate-200 bg-[#F1F5F9] px-4 py-4 space-y-3">
              {nav.map((item) => (
                <div key={item.label} className="border-b border-slate-200 pb-2">
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-1 text-sm font-semibold text-[#0B1F3A]"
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

        {/* Traditional Institutional Footer */}
        <footer className="bg-[#0B1F3A] text-slate-300 border-t-4 border-[#B99A54]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
              <div>
                <h3 className="font-[var(--font-playfair)] text-lg font-bold text-white">
                  {CENTRE_INFO.name}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-slate-300">
                  {CENTRE_INFO.tagline}. All content on this demonstration portal is illustrative.
                </p>
                <div className="mt-4 space-y-2 text-xs text-slate-300">
                  <p className="flex items-start gap-2">
                    <MapPin className="h-3.5 w-3.5 mt-0.5 text-[#B99A54] shrink-0" />
                    <span>{CENTRE_INFO.location}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 text-[#B99A54] shrink-0" />
                    <span>{CENTRE_INFO.email}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-[#B99A54] shrink-0" />
                    <span>{CENTRE_INFO.phone}</span>
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-[#B99A54]">
                  Research &amp; Innovation
                </h4>
                <ul className="mt-4 space-y-2 text-xs">
                  <li><Link href={`${basePath}/research`} className="hover:text-white">Research Areas</Link></li>
                  <li><Link href={`${basePath}/projects`} className="hover:text-white">Research Projects</Link></li>
                  <li><Link href={`${basePath}/publications`} className="hover:text-white">Publications</Link></li>
                  <li><Link href={`${basePath}/patents`} className="hover:text-white">Patents &amp; IP</Link></li>
                  <li><Link href={`${basePath}/technologies`} className="hover:text-white">Technologies &amp; TRL</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-[#B99A54]">
                  Institution
                </h4>
                <ul className="mt-4 space-y-2 text-xs">
                  <li><Link href={`${basePath}/about`} className="hover:text-white">About the Centre</Link></li>
                  <li><Link href={`${basePath}/team`} className="hover:text-white">Faculty &amp; Researchers</Link></li>
                  <li><Link href={`${basePath}/laboratories`} className="hover:text-white">Laboratory Facilities</Link></li>
                  <li><Link href={`${basePath}/collaborations`} className="hover:text-white">Collaborations</Link></li>
                  <li><Link href={`${basePath}/careers`} className="hover:text-white">Careers &amp; Fellowships</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-[#B99A54]">
                  Resources &amp; Updates
                </h4>
                <ul className="mt-4 space-y-2 text-xs">
                  <li><Link href={`${basePath}/events`} className="hover:text-white">Events &amp; Symposia</Link></li>
                  <li><Link href={`${basePath}/news`} className="hover:text-white">News &amp; Notices</Link></li>
                  <li><Link href={`${basePath}/gallery`} className="hover:text-white">Optical Imaging Gallery</Link></li>
                  <li><Link href={`${basePath}/documents`} className="hover:text-white">Documents &amp; Reports</Link></li>
                  <li><Link href={`${basePath}/contact`} className="hover:text-white">Contact &amp; Enquiries</Link></li>
                </ul>
              </div>
            </div>

            <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-700/70 pt-6 text-xs text-slate-400 sm:flex-row">
              <p>© 2026 {CENTRE_INFO.name} — Theme 01: Academic Excellence (Illustrative Demo).</p>
              <Link href="/" className="text-[#B99A54] hover:underline">
                ← Return to Theme Showcase
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </ThemeShellFrame>
  );
}

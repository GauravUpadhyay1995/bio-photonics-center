"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Bell, Building, ScrollText } from "lucide-react";
import {
  CENTRE_INFO,
  LABORATORIES,
  PUBLICATIONS,
  RESEARCH_AREAS,
  EVENTS,
} from "@/data";

export function Theme6Home() {
  const basePath = "/theme-6";
  const [selectedLab, setSelectedLab] = useState(0);
  const lab = LABORATORIES[selectedLab] || LABORATORIES[0];

  return (
    <div className="bg-[#FFFBEB] text-[#450A0A]">
      {/* Official Gazette Notice Banner */}
      <div className="bg-[#7F1D1D] text-[#FEF3C7] border-b border-[#B45309]/40">
        <div className="mx-auto max-w-7xl px-4 py-2.5 sm:px-6 lg:px-8 flex items-center gap-3 text-xs">
          <Bell className="h-4 w-4 text-[#FBBF24] shrink-0 animate-pulse" />
          <span className="font-medium truncate">{CENTRE_INFO.announcement}</span>
          <Link href={`${basePath}/events`} className="ml-auto font-bold underline shrink-0">
            Notices →
          </Link>
        </div>
      </div>

      {/* Broadsheet Heritage Masthead Hero */}
      <section className="border-b-2 border-[#7F1D1D]/20 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center border-b border-[#7F1D1D]/20 pb-8 space-y-4">
            <div className="text-xs font-mono uppercase tracking-[0.25em] text-[#B45309]">
              NATIONAL ACADEMY OF OPTICAL SCIENCES • EST. {CENTRE_INFO.established}
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-[var(--font-merriweather)] text-4xl sm:text-5xl lg:text-6xl font-bold text-[#7F1D1D] leading-tight"
            >
              {CENTRE_INFO.name}
            </motion.h1>
            <p className="mx-auto max-w-2xl text-base text-[#78350F] leading-relaxed">
              {CENTRE_INFO.tagline}
            </p>
          </div>

          {/* 3-Column Academic Broadsheet */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10">
            <div className="lg:col-span-4 space-y-4 lg:border-r border-[#7F1D1D]/15 lg:pr-6">
              <div className="text-xs font-bold uppercase tracking-widest text-[#B45309]">
                From the Director&apos;s Desk
              </div>
              <blockquote className="font-[var(--font-merriweather)] text-base italic leading-relaxed text-[#450A0A]">
                &ldquo;{CENTRE_INFO.directorQuote}&rdquo;
              </blockquote>
              <div className="text-xs font-semibold text-[#7F1D1D]">
                — {CENTRE_INFO.directorName}
              </div>
              <Link
                href={`${basePath}/about`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B45309] hover:underline pt-2"
              >
                <span>Read Institutional Charter</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="lg:col-span-4 space-y-3 lg:border-r border-[#7F1D1D]/15 lg:pr-6">
              <div className="text-xs font-bold uppercase tracking-widest text-[#B45309]">
                Research Mandate
              </div>
              <p className="text-sm leading-relaxed text-[#78350F]">{CENTRE_INFO.mission}</p>
              <div className="grid grid-cols-2 gap-3 pt-2">
                {CENTRE_INFO.statistics.map((s) => (
                  <div key={s.label} className="bg-white border border-[#B45309]/25 p-3">
                    <div className="font-[var(--font-merriweather)] text-xl font-bold text-[#7F1D1D]">
                      {s.value}
                    </div>
                    <div className="text-[11px] text-[#78350F]">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 space-y-3">
              <div className="text-xs font-bold uppercase tracking-widest text-[#B45309]">
                Upcoming Symposia
              </div>
              {EVENTS.slice(0, 3).map((ev) => (
                <div key={ev.slug} className="bg-white border border-[#B45309]/25 p-3.5">
                  <div className="text-[11px] font-mono text-[#B45309]">{ev.date}</div>
                  <div className="font-bold text-sm text-[#450A0A] mt-0.5">{ev.title}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Split-Pane Laboratory Beamtime Directory */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B45309]">
          <Building className="h-4 w-4" />
          <span>Core Optical Laboratories ({LABORATORIES.length})</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 bg-white border border-[#B45309]/30 shadow-sm overflow-hidden">
          <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-[#B45309]/20 p-4 space-y-2 bg-[#FEF3C7]/35">
            {LABORATORIES.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setSelectedLab(idx)}
                className={`w-full text-left p-3.5 border text-xs transition cursor-pointer ${
                  selectedLab === idx
                    ? "bg-[#7F1D1D] text-white border-[#7F1D1D]"
                    : "bg-white text-[#450A0A] border-[#B45309]/20 hover:border-[#7F1D1D]"
                }`}
              >
                <div className="font-bold">{item.shortName}</div>
                <div className="opacity-75 mt-0.5">{item.inCharge}</div>
              </button>
            ))}
          </div>

          <div className="md:col-span-8 p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap justify-between items-center gap-2">
              <span className="text-xs font-mono uppercase px-2.5 py-1 bg-[#FEF3C7] text-[#B45309] border border-[#B45309]/30">
                {lab.bookingStatus}
              </span>
              <span className="text-xs font-mono text-[#7F1D1D]">PI: {lab.inCharge}</span>
            </div>
            <h3 className="font-[var(--font-merriweather)] text-2xl font-bold text-[#7F1D1D]">
              {lab.name}
            </h3>
            <p className="text-sm text-[#78350F] leading-relaxed">{lab.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
              <div className="bg-[#FFFBEB] p-4 border border-[#B45309]/20 space-y-1.5">
                <div className="font-bold uppercase text-[#B45309]">Capabilities</div>
                {lab.capabilities.map((c) => (
                  <div key={c}>• {c}</div>
                ))}
              </div>
              <div className="bg-[#FFFBEB] p-4 border border-[#B45309]/20 space-y-1.5">
                <div className="font-bold uppercase text-[#B45309]">Equipment</div>
                {lab.equipmentHighlights.map((e) => (
                  <div key={e}>• {e}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research & Archive Footer Strip */}
      <section className="bg-white border-t border-[#B45309]/25 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B45309] mb-4">
              <ScrollText className="h-4 w-4" />
              <span>Research Divisions ({RESEARCH_AREAS.length})</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {RESEARCH_AREAS.slice(0, 6).map((r) => (
                <Link
                  key={r.slug}
                  href={`${basePath}/research/${r.slug}`}
                  className="p-3 border border-[#B45309]/20 hover:border-[#7F1D1D] text-xs font-semibold"
                >
                  {r.title}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#B45309] mb-4">
              Recent Archive ({PUBLICATIONS.length} Papers)
            </div>
            <div className="space-y-2.5">
              {PUBLICATIONS.slice(0, 3).map((p) => (
                <div key={p.id} className="p-3 border border-[#B45309]/20 text-xs">
                  <div className="font-mono text-[#B45309]">{p.venue} • {p.year}</div>
                  <div className="font-semibold mt-0.5">{p.title}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

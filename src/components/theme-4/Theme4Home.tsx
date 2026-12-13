"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  CENTRE_INFO,
  RESEARCH_AREAS,
  PUBLICATIONS,
  TEAM_MEMBERS,
} from "@/data";

export function Theme4Home() {
  const basePath = "/theme-4";
  const [angle, setAngle] = useState(42);
  const [pubFilter, setPubFilter] = useState<"ALL" | "Journal" | "Conference">("ALL");

  const shift = (angle - 42) * 1.4;
  const filteredPubs =
    pubFilter === "ALL"
      ? PUBLICATIONS
      : PUBLICATIONS.filter((p) => p.type.toLowerCase().includes(pubFilter.toLowerCase()));

  return (
    <div className="bg-white text-[#171717]">
      {/* Swiss Editorial Hero + Interactive Prism Dispersion */}
      <section className="border-b border-[#E5E5E5] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 lg:border-r border-[#E5E5E5] lg:pr-10"
            >
              <div className="font-mono text-xs uppercase tracking-widest text-[#2563EB]">
                00 / SWISS-PRECISION BIOPHOTONICS INSTITUTE
              </div>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#171717] sm:text-5xl lg:text-6xl leading-[1.04]">
                Optical Physics Meets Living Architecture.
              </h1>
              <p className="mt-5 max-w-xl text-base text-neutral-600 leading-relaxed">
                {CENTRE_INFO.vision}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`${basePath}/publications`}
                  className="bg-[#171717] px-6 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-white hover:bg-[#2563EB] transition"
                >
                  Publication Index →
                </Link>
                <Link
                  href={`${basePath}/research`}
                  className="border border-[#171717] px-6 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-[#171717] hover:bg-neutral-100 transition"
                >
                  Research Divisions
                </Link>
              </div>
            </motion.div>

            {/* Interactive Prism Dispersion SVG */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between font-mono text-xs text-neutral-500">
                <span>FIG 01 — SPECTRAL DISPERSION</span>
                <span className="text-[#2563EB]">θ₁ = {angle}°</span>
              </div>
              <svg viewBox="0 0 360 220" className="w-full border border-[#E5E5E5] bg-neutral-50 p-2">
                <line x1="10" y1={125 + shift} x2="145" y2="105" stroke="#171717" strokeWidth="2.5" />
                <polygon
                  points="180,25 105,185 255,185"
                  fill="rgba(37,99,235,0.08)"
                  stroke="#171717"
                  strokeWidth="1.8"
                />
                <line x1="212" y1="102" x2="350" y2={72 - shift * 0.6} stroke="#ef4444" strokeWidth="2.2" />
                <line x1="216" y1="110" x2="350" y2="112" stroke="#10b981" strokeWidth="2.2" />
                <line x1="220" y1="118" x2="350" y2="150" stroke="#2563EB" strokeWidth="2.2" />
                <line x1="224" y1="126" x2="350" y2={188 + shift * 0.9} stroke="#7c3aed" strokeWidth="2.2" />
              </svg>
              <div className="space-y-1">
                <div className="flex justify-between font-mono text-[11px] text-neutral-500">
                  <span>Adjust Incidence Angle</span>
                  <span>n = 1.517 (BK7)</span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={60}
                  value={angle}
                  onChange={(e) => setAngle(Number(e.target.value))}
                  className="w-full accent-[#2563EB] cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Monochrome Key Figures */}
      <section className="border-b border-[#E5E5E5]">
        <div className="mx-auto max-w-7xl grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E5E5E5]">
          {CENTRE_INFO.statistics.map((s, idx) => (
            <div key={s.label} className="p-7">
              <div className="font-mono text-[10px] text-neutral-400">0{idx + 1}</div>
              <div className="mt-1 text-3xl font-semibold tracking-tight text-[#171717]">{s.value}</div>
              <div className="mt-1 text-xs font-medium text-neutral-600">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Publication-First Interactive Filterable Table */}
      <section className="border-b border-[#E5E5E5] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono text-xs text-[#2563EB]">01 / SCHOLARLY RECORD</span>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight">Selected Publications</h2>
            </div>
            <div className="flex gap-2">
              {(["ALL", "Journal", "Conference"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setPubFilter(t)}
                  className={`px-3 py-1.5 font-mono text-xs border transition cursor-pointer ${
                    pubFilter === t
                      ? "bg-[#171717] text-white border-[#171717]"
                      : "bg-white text-neutral-600 border-[#E5E5E5] hover:border-[#171717]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
            {filteredPubs.slice(0, 6).map((pub) => (
              <motion.div
                layout
                key={pub.id}
                className="py-5 grid grid-cols-1 gap-2 md:grid-cols-12 items-baseline hover:bg-neutral-50 px-2 transition"
              >
                <div className="md:col-span-2 font-mono text-xs text-neutral-500">
                  {pub.year} • {pub.type}
                </div>
                <div className="md:col-span-7 font-medium text-[#171717]">{pub.title}</div>
                <div className="md:col-span-3 font-mono text-xs text-[#2563EB] md:text-right">
                  {pub.venue}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hairline Research Architecture Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="font-mono text-xs text-[#2563EB]">02 / RESEARCH ARCHITECTURE</span>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight">
              Disciplines ({RESEARCH_AREAS.length})
            </h2>
          </div>
          <Link href={`${basePath}/team`} className="font-mono text-xs text-[#2563EB] hover:underline">
            Faculty Directory ({TEAM_MEMBERS.length}) →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#E5E5E5]">
          {RESEARCH_AREAS.slice(0, 6).map((area, idx) => (
            <Link
              key={area.slug}
              href={`${basePath}/research/${area.slug}`}
              className="group border-r border-b border-[#E5E5E5] p-6 hover:bg-neutral-50 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between font-mono text-xs text-neutral-400">
                  <span>0{idx + 1}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#2563EB] opacity-0 group-hover:opacity-100 transition" />
                </div>
                <h3 className="mt-3 font-semibold text-lg text-[#171717]">{area.title}</h3>
                <p className="mt-2 text-xs text-neutral-600 leading-relaxed">{area.shortDescription}</p>
              </div>
              <div className="mt-4 font-mono text-[11px] text-[#2563EB]">{area.metricsLabel}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

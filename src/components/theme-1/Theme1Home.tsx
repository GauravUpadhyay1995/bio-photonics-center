"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Award, BookOpen, Building2, ChevronRight, Compass } from "lucide-react";
import {
  CENTRE_INFO,
  RESEARCH_AREAS,
  PUBLICATIONS,
  LABORATORIES,
  TEAM_MEMBERS,
} from "@/data";

const MILESTONES = [
  {
    year: "2016",
    title: "Charter & Founding Optical Laboratories",
    detail:
      "Established as an interdisciplinary national centre uniting ultrafast laser physics, biomedical engineering, and translational ophthalmology.",
  },
  {
    year: "2020",
    title: "ISO-Adjacent Nanophotonics & FLIM Core",
    detail:
      "Commissioned vibration-isolated two-photon fluorescence lifetime (FLIM) and plasmonic biosensor fabrication suites.",
  },
  {
    year: "2024",
    title: "Multi-Centre Clinical Optical Trials",
    detail:
      "Launched portable swept-source OCT retinal screening and distal-filtered Raman oncology margin probes in partner hospitals.",
  },
  {
    year: "2026",
    title: "Quantum & Deep-Tissue Biophotonics",
    detail:
      "Expanded into sub-picowatt entangled-photon OCT, NIR-II photoacoustic tomography, and holographic optogenetics.",
  },
];

export function Theme1Home() {
  const basePath = "/theme-1";
  const [activeYear, setActiveYear] = useState(3);

  return (
    <div className="bg-white text-[#0B1F3A]">
      {/* Grand Centered Academic Authority Banner + Overlapping Crest Cards */}
      <section className="relative bg-[#0B1F3A] text-white pt-16 pb-28 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 0%, rgba(185,154,84,0.45), transparent 60%)",
          }}
        />
        <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 border border-[#B99A54]/50 bg-[#B99A54]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C983]"
          >
            <Award className="h-3.5 w-3.5" />
            <span>Established {CENTRE_INFO.established} • {CENTRE_INFO.shortName}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mt-6 font-[var(--font-playfair)] text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl leading-[1.1]"
          >
            Advancing Light-Based Science for{" "}
            <span className="text-[#E5C983] italic">Biomedical Discovery</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-base text-slate-300 leading-relaxed"
          >
            {CENTRE_INFO.vision}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-wrap justify-center gap-4"
          >
            <Link
              href={`${basePath}/research`}
              className="inline-flex items-center gap-2 bg-[#B99A54] px-6 py-3.5 text-sm font-semibold text-[#0B1F3A] hover:bg-[#d1b26d] transition"
            >
              <span>Explore Research Divisions</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={`${basePath}/about`}
              className="inline-flex items-center gap-2 border border-white/30 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition"
            >
              <span>Charter &amp; Governance</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Overlapping 4-Card Institutional Metrics Strip */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 -mt-14 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CENTRE_INFO.statistics.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="border-t-4 border-[#B99A54] bg-white p-6 shadow-xl border border-slate-200"
            >
              <div className="font-[var(--font-playfair)] text-3xl font-bold text-[#0B1F3A]">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-600">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Interactive Institutional Milestone Timeline + Director's Monograph */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B99A54]">
                Institutional Chronology
              </span>
              <h2 className="mt-2 font-[var(--font-playfair)] text-3xl font-bold text-[#0B1F3A]">
                A Decade of Optical Translation
              </h2>
            </div>

            <div className="flex gap-2">
              {MILESTONES.map((m, idx) => (
                <button
                  key={m.year}
                  onClick={() => setActiveYear(idx)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border transition cursor-pointer ${
                    activeYear === idx
                      ? "bg-[#0B1F3A] text-[#E5C983] border-[#0B1F3A]"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:border-[#B99A54]"
                  }`}
                >
                  {m.year}
                </button>
              ))}
            </div>

            {/* Animated Gold Progress Line */}
            <div className="h-1 w-full bg-slate-200 overflow-hidden">
              <motion.div
                className="h-full bg-[#B99A54]"
                animate={{ width: `${((activeYear + 1) / MILESTONES.length) * 100}%` }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={MILESTONES[activeYear].year}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="border border-slate-200 bg-[#F8FAFC] p-6"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[#B99A54]">
                  Milestone {MILESTONES[activeYear].year}
                </div>
                <h3 className="mt-1 font-[var(--font-playfair)] text-xl font-bold text-[#0B1F3A]">
                  {MILESTONES[activeYear].title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {MILESTONES[activeYear].detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Director's Desk Formal Quote Card */}
          <div className="lg:col-span-5 border border-[#B99A54]/40 bg-[#0B1F3A] text-white p-8 space-y-5">
            <Compass className="h-7 w-7 text-[#E5C983]" />
            <blockquote className="font-[var(--font-playfair)] text-lg italic leading-relaxed text-slate-100">
              &ldquo;{CENTRE_INFO.directorQuote}&rdquo;
            </blockquote>
            <div className="pt-4 border-t border-white/15">
              <div className="font-semibold text-[#E5C983]">{CENTRE_INFO.directorName}</div>
              <div className="text-xs text-slate-300 mt-0.5">{CENTRE_INFO.directorTitle}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Column Asymmetric Academic Research Divisions */}
      <section className="bg-[#F1F5F9] border-y border-slate-200 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B99A54]">
                Research Divisions
              </span>
              <h2 className="mt-1 font-[var(--font-playfair)] text-3xl font-bold text-[#0B1F3A]">
                Core Scientific Programs ({RESEARCH_AREAS.length})
              </h2>
            </div>
            <Link
              href={`${basePath}/research`}
              className="text-sm font-semibold text-[#0B1F3A] hover:text-[#B99A54] inline-flex items-center gap-1"
            >
              <span>All Programs</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {RESEARCH_AREAS.slice(0, 6).map((area, idx) => (
              <motion.div
                key={area.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-white border border-slate-200 p-6 flex flex-col justify-between hover:border-[#B99A54] transition"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#B99A54]">
                    <span>DIVISION 0{idx + 1}</span>
                    <span>{area.metricsLabel}</span>
                  </div>
                  <h3 className="mt-2 font-[var(--font-playfair)] text-xl font-bold text-[#0B1F3A]">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {area.shortDescription}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">{area.keyFocus.slice(0, 2).join(" • ")}</span>
                  <Link
                    href={`${basePath}/research/${area.slug}`}
                    className="font-semibold text-[#0B1F3A] hover:text-[#B99A54]"
                  >
                    Read Dossier →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities & Faculty Strip */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B99A54]">
            <Building2 className="h-4 w-4" />
            <span>National-Grade Infrastructure</span>
          </div>
          <h2 className="font-[var(--font-playfair)] text-2xl font-bold">Core Laboratories</h2>
          <div className="space-y-3">
            {LABORATORIES.slice(0, 4).map((lab) => (
              <div key={lab.id} className="border border-slate-200 p-4 flex items-center justify-between gap-4">
                <div>
                  <div className="font-semibold text-sm text-[#0B1F3A]">{lab.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{lab.inCharge}</div>
                </div>
                <Link href={`${basePath}/laboratories`} className="text-xs font-semibold text-[#B99A54] shrink-0">
                  Specs →
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B99A54]">
            <BookOpen className="h-4 w-4" />
            <span>Scholarly Output &amp; Faculty</span>
          </div>
          <h2 className="font-[var(--font-playfair)] text-2xl font-bold">Recent Publications</h2>
          <div className="space-y-3">
            {PUBLICATIONS.slice(0, 3).map((pub) => (
              <div key={pub.id} className="border border-slate-200 p-4">
                <div className="text-xs font-mono text-[#B99A54]">{pub.venue} • {pub.year}</div>
                <div className="font-semibold text-sm text-[#0B1F3A] mt-1">{pub.title}</div>
              </div>
            ))}
            <div className="pt-2 flex flex-wrap gap-2">
              {TEAM_MEMBERS.slice(0, 4).map((m) => (
                <Link
                  key={m.slug}
                  href={`${basePath}/team/${m.slug}`}
                  className="text-xs px-3 py-1.5 border border-slate-200 bg-slate-50 hover:border-[#B99A54]"
                >
                  {m.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

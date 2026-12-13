"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Layers, Cpu, Award } from "lucide-react";
import {
  CENTRE_INFO,
  RESEARCH_AREAS,
  RESEARCH_PROJECTS,
  PUBLICATIONS,
  LABORATORIES,
  TECHNOLOGIES,
  TEAM_MEMBERS,
  EVENTS,
  NEWS_ITEMS,
  COLLABORATORS,
} from "@/data";

export function Theme5Home() {
  const basePath = "/theme-5";
  const [selectedTechIdx, setSelectedTechIdx] = useState(0);
  const activeTech = TECHNOLOGIES[selectedTechIdx] ?? TECHNOLOGIES[0];

  return (
    <div className="bg-[#F5F3FF]">
      {/* Spectrum-Inspired Innovation Hero */}
      <section className="bg-gradient-to-br from-[#312E81] via-[#3B2F96] to-[#4C1D95] text-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <span className="inline-block rounded-full bg-white/10 border border-[#A78BFA]/40 px-3.5 py-1 text-xs font-semibold text-[#DDD6FE]">
              Optical Spectrum &amp; Translational Innovation
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl leading-tight">
              Transforming Photonic Discovery into{" "}
              <span className="text-[#A78BFA]">Clinical Reality</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base text-violet-100/90 leading-relaxed">
              {CENTRE_INFO.mission}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`${basePath}/technologies`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#7C3AED] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6D28D9] transition"
              >
                <span>Explore TRL Technologies</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`${basePath}/research`}
                className="inline-flex items-center gap-2 rounded-lg border border-violet-300/40 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
              >
                <span>Research Spectrum</span>
              </Link>
            </div>
          </motion.div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-violet-400/30 bg-[#1E1B4B]/80 p-4 shadow-2xl">
              <img
                src="/images/science/pdt-therapy.svg"
                alt="Illustrative photodynamic therapy wavelength diagram"
                className="w-full rounded-lg"
              />
              <div className="mt-3 flex items-center justify-between text-xs text-violet-200">
                <span>NIR Photonic Spectrum Window</span>
                <span className="font-mono text-[#A78BFA]">660–1270 nm</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Technology & TRL Spotlight (Unique to Theme 5) */}
      <section className="py-16 bg-white border-b border-violet-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#7C3AED]">
                Interactive Commercialization Pipeline
              </span>
              <h2 className="mt-1 text-3xl font-bold text-[#312E81]">
                Technology Readiness &amp; Licensing
              </h2>
            </div>
            <Link href={`${basePath}/technologies`} className="text-sm font-semibold text-[#7C3AED] hover:underline">
              View All {TECHNOLOGIES.length} Technologies →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-2.5">
              {TECHNOLOGIES.map((tech, idx) => (
                <button
                  key={tech.slug}
                  type="button"
                  onClick={() => setSelectedTechIdx(idx)}
                  className={`w-full text-left rounded-lg border p-4 transition ${
                    selectedTechIdx === idx
                      ? "border-[#7C3AED] bg-[#F5F3FF] shadow-xs"
                      : "border-violet-100 bg-white hover:border-violet-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[#312E81]">{tech.title}</span>
                    <span className="rounded bg-[#312E81] px-2 py-0.5 font-mono text-[10px] text-white">
                      TRL {tech.trl}
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-[#7C3AED] font-medium">
                    {tech.commercializationStatus}
                  </div>
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 rounded-xl border border-violet-200 bg-[#F5F3FF]/60 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7C3AED] px-3 py-1 text-xs font-semibold text-white">
                    <Cpu className="h-3.5 w-3.5" /> TRL {activeTech.trl} / 9
                  </span>
                  <span className="text-xs font-semibold text-[#312E81]">
                    {activeTech.commercializationStatus}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-[#312E81]">{activeTech.title}</h3>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-lg bg-white p-4 border border-violet-100">
                    <div className="text-[11px] font-bold uppercase text-[#7C3AED]">Problem Statement</div>
                    <p className="mt-1 text-xs text-slate-600">{activeTech.problemStatement}</p>
                  </div>
                  <div className="rounded-lg bg-white p-4 border border-violet-100">
                    <div className="text-[11px] font-bold uppercase text-[#312E81]">Photonic Solution</div>
                    <p className="mt-1 text-xs text-slate-600">{activeTech.proposedSolution}</p>
                  </div>
                </div>
                <img src={activeTech.image} alt={activeTech.imageAlt} className="mt-4 h-44 w-full object-cover rounded-lg border border-violet-200" />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {activeTech.applications.map((app) => (
                  <span key={app} className="rounded-md bg-white border border-violet-200 px-2.5 py-1 text-xs font-medium text-[#312E81]">
                    {app}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Timeline & Stats */}
      <section className="py-12 bg-[#312E81] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {CENTRE_INFO.statistics.map((s) => (
            <div key={s.label} className="border-l-2 border-[#A78BFA] pl-4">
              <div className="text-3xl font-extrabold text-white">{s.value}</div>
              <div className="text-xs font-medium text-violet-200 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Research Areas */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-[#312E81]">Research Areas</h2>
            <Link href={`${basePath}/research`} className="text-sm font-semibold text-[#7C3AED]">All Areas →</Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {RESEARCH_AREAS.map((area) => (
              <Link
                key={area.slug}
                href={`${basePath}/research/${area.slug}`}
                className="rounded-lg border border-violet-200 bg-white p-5 hover:border-[#7C3AED] hover:shadow-md transition"
              >
                <span className="font-mono text-[10px] font-semibold text-[#7C3AED]">{area.metricsLabel}</span>
                <h3 className="mt-1.5 text-base font-bold text-[#312E81]">{area.title}</h3>
                <p className="mt-2 text-xs text-slate-600 line-clamp-3">{area.shortDescription}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Projects, Labs, Publications, Team, Events, News */}
      <section className="py-16 bg-white border-t border-violet-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-[#312E81] mb-4 flex items-center gap-2">
                <Layers className="h-5 w-5 text-[#7C3AED]" /> Active Projects
              </h2>
              <div className="space-y-3">
                {RESEARCH_PROJECTS.slice(0, 3).map((p) => (
                  <Link key={p.slug} href={`${basePath}/projects/${p.slug}`} className="block rounded-lg border border-violet-100 bg-[#F5F3FF]/50 p-4 hover:border-[#7C3AED]">
                    <div className="text-[11px] font-semibold text-[#7C3AED]">{p.code} • {p.status}</div>
                    <div className="text-sm font-bold text-[#312E81] mt-1">{p.title}</div>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#312E81] mb-4 flex items-center gap-2">
                <Award className="h-5 w-5 text-[#7C3AED]" /> Publications &amp; Facilities
              </h2>
              <div className="space-y-3">
                {PUBLICATIONS.slice(0, 2).map((pub) => (
                  <div key={pub.id} className="rounded-lg border border-violet-100 p-4">
                    <div className="text-[11px] font-semibold text-[#7C3AED]">{pub.year} • {pub.venue}</div>
                    <div className="text-sm font-bold text-[#312E81] mt-1">{pub.title}</div>
                  </div>
                ))}
                <div className="rounded-lg border border-violet-100 p-4 bg-[#F5F3FF]/40">
                  <div className="text-xs font-bold text-[#312E81]">{LABORATORIES.length} Core Optical Laboratories</div>
                  <div className="text-xs text-slate-600 mt-1">{TEAM_MEMBERS.length} Researchers • {EVENTS.length} Events • {NEWS_ITEMS.length} Updates • {COLLABORATORS.length} Partners</div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-gradient-to-r from-[#312E81] to-[#7C3AED] p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold">License or Co-Develop Photonic Technologies</h3>
              <p className="text-sm text-violet-100 mt-1">Connect with our technology transfer and research teams.</p>
            </div>
            <Link href={`${basePath}/contact`} className="rounded-lg bg-white px-5 py-2.5 text-xs font-bold text-[#312E81] hover:bg-violet-100 shrink-0">
              Enquire Now →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Cpu, Layers, Radio, Sparkles } from "lucide-react";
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

export function Theme2Home() {
  const basePath = "/theme-2";

  return (
    <div className="bg-[#020617] text-slate-100">
      {/* Immersive Dark Laser-Inspired Hero */}
      <section className="relative overflow-hidden border-b border-slate-800">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(34,211,238,0.16),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(129,140,248,0.12),_transparent_50%)]"
        />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24 relative">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] text-[#22D3EE]">
                <Sparkles className="h-3 w-3" />
                <span>BIOPHOTONICS // NEXT-GEN DIAGNOSTICS</span>
              </div>
              <h1 className="mt-5 font-[var(--font-space-grotesk)] text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.08]">
                Coherent Light.{" "}
                <span className="text-[#22D3EE]">Cellular Precision.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base text-slate-300 leading-relaxed">
                {CENTRE_INFO.mission}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`${basePath}/research`}
                  className="inline-flex items-center gap-2 rounded-md bg-[#22D3EE] px-5 py-3 font-[var(--font-space-grotesk)] text-sm font-bold text-[#020617] hover:bg-[#67E8F9] transition"
                >
                  <span>Explore Research Matrix</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`${basePath}/technologies`}
                  className="inline-flex items-center gap-2 rounded-md border border-indigo-400/40 bg-indigo-500/10 px-5 py-3 font-[var(--font-space-grotesk)] text-sm font-semibold text-[#818CF8] hover:bg-indigo-500/20 transition"
                >
                  <span>TRL Innovation Pipeline</span>
                </Link>
              </div>
            </motion.div>

            {/* Optical Telemetry Console */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="rounded-lg border border-slate-800 bg-[#0F172A]/90 p-4 shadow-2xl">
                <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-slate-400">
                  <span>OPTICAL_BENCH_03 // LIVE_SCHEMATIC</span>
                  <span className="text-[#22D3EE]">120 fs • 1060 nm</span>
                </div>
                <img
                  src="/images/science/laser-interferometer.svg"
                  alt="Illustrative ultrafast laser optical bench"
                  className="w-full rounded border border-slate-800"
                />
                <div className="mt-4 grid grid-cols-3 gap-2 font-mono text-center">
                  <div className="rounded bg-[#020617] p-2 border border-slate-800">
                    <div className="text-sm font-bold text-[#22D3EE]">4.2 µm</div>
                    <div className="text-[10px] text-slate-400">OCT Axial</div>
                  </div>
                  <div className="rounded bg-[#020617] p-2 border border-slate-800">
                    <div className="text-sm font-bold text-[#818CF8]">fM</div>
                    <div className="text-[10px] text-slate-400">LSPR Limit</div>
                  </div>
                  <div className="rounded bg-[#020617] p-2 border border-slate-800">
                    <div className="text-sm font-bold text-emerald-400">TRL 4–7</div>
                    <div className="text-[10px] text-slate-400">Translation</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Telemetry Stats */}
      <section className="border-b border-slate-800 bg-[#0F172A]/60 py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:grid-cols-4 sm:px-6 lg:px-8">
          {CENTRE_INFO.statistics.map((s) => (
            <div key={s.label} className="rounded-md border border-slate-800 bg-[#020617] p-5">
              <div className="font-[var(--font-space-grotesk)] text-3xl font-bold text-[#22D3EE]">
                {s.value}
              </div>
              <div className="mt-1 text-xs font-medium text-slate-200">{s.label}</div>
              <div className="mt-0.5 font-mono text-[10px] text-slate-500">{s.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Asymmetric Research Areas */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-mono text-xs text-[#22D3EE]">01 // RESEARCH_DOMAINS</span>
              <h2 className="mt-1 font-[var(--font-space-grotesk)] text-3xl font-bold text-white">
                Optical &amp; Photonic Frontiers
              </h2>
            </div>
            <Link href={`${basePath}/research`} className="font-mono text-xs text-[#818CF8] hover:text-[#22D3EE]">
              VIEW_ALL_8_DOMAINS →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {RESEARCH_AREAS.map((area, idx) => (
              <Link
                key={area.slug}
                href={`${basePath}/research/${area.slug}`}
                className={`group rounded-md border border-slate-800 bg-[#0F172A] p-5 transition hover:border-[#22D3EE] ${
                  idx === 0 || idx === 5 ? "lg:col-span-2" : ""
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] text-[#22D3EE]">
                  <span>{area.metricsLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100" />
                </div>
                <h3 className="mt-2 font-[var(--font-space-grotesk)] text-lg font-bold text-white group-hover:text-[#22D3EE]">
                  {area.title}
                </h3>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  {area.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies & TRL */}
      <section className="border-y border-slate-800 bg-[#0F172A]/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="font-mono text-xs text-[#818CF8]">02 // TRANSLATIONAL_TECH</span>
              <h2 className="mt-1 font-[var(--font-space-grotesk)] text-3xl font-bold text-white">
                Hardware &amp; AI Platforms
              </h2>
            </div>
            <Link href={`${basePath}/technologies`} className="font-mono text-xs text-[#22D3EE] hover:underline">
              FULL_TRL_CATALOG →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {TECHNOLOGIES.slice(0, 3).map((tech) => (
              <div key={tech.slug} className="rounded-md border border-slate-800 bg-[#020617] p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="rounded bg-cyan-500/15 px-2.5 py-0.5 font-mono text-xs text-[#22D3EE]">
                    TRL {tech.trl}/9
                  </span>
                  <Cpu className="h-4 w-4 text-[#818CF8]" />
                </div>
                <h3 className="font-[var(--font-space-grotesk)] text-base font-bold text-white">
                  {tech.title}
                </h3>
                <p className="mt-2 text-xs text-slate-400">{tech.proposedSolution}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Active Projects & Core Labs */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-[var(--font-space-grotesk)] text-2xl font-bold text-white flex items-center gap-2">
                <Layers className="h-5 w-5 text-[#22D3EE]" /> Active Programs
              </h2>
              <Link href={`${basePath}/projects`} className="font-mono text-xs text-[#22D3EE]">ALL_PROJECTS →</Link>
            </div>
            <div className="space-y-3">
              {RESEARCH_PROJECTS.slice(0, 4).map((p) => (
                <Link
                  key={p.slug}
                  href={`${basePath}/projects/${p.slug}`}
                  className="block rounded-md border border-slate-800 bg-[#0F172A] p-4 hover:border-[#818CF8] transition"
                >
                  <div className="flex justify-between font-mono text-[11px] text-slate-400">
                    <span>{p.code}</span>
                    <span className="text-[#22D3EE]">{p.status}</span>
                  </div>
                  <h3 className="mt-1.5 font-[var(--font-space-grotesk)] text-base font-bold text-white">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">{p.abstract}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-[var(--font-space-grotesk)] text-2xl font-bold text-white flex items-center gap-2">
                <Radio className="h-5 w-5 text-[#818CF8]" /> Core Labs
              </h2>
              <Link href={`${basePath}/laboratories`} className="font-mono text-xs text-[#818CF8]">LABS →</Link>
            </div>
            <div className="space-y-3">
              {LABORATORIES.map((lab) => (
                <div key={lab.id} className="rounded-md border border-slate-800 bg-[#0F172A] p-4 flex gap-3 items-center">
                  <img src={lab.image} alt={lab.imageAlt} className="h-16 w-20 rounded object-cover border border-slate-700 shrink-0" />
                  <div>
                    <h3 className="text-sm font-bold text-white">{lab.shortName}</h3>
                    <p className="text-xs text-slate-400 line-clamp-2">{lab.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Publications, Team, Events, News, Partners */}
      <section className="border-t border-slate-800 bg-[#0F172A]/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-[var(--font-space-grotesk)] text-2xl font-bold text-white">
                Recent Publications
              </h2>
              <Link href={`${basePath}/publications`} className="font-mono text-xs text-[#22D3EE]">ARCHIVE →</Link>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {PUBLICATIONS.filter((p) => p.featured).map((pub) => (
                <div key={pub.id} className="rounded-md border border-slate-800 bg-[#020617] p-5">
                  <div className="font-mono text-[10px] text-[#818CF8]">
                    {pub.year} {"//"} {pub.demoReferenceId}
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-white">{pub.title}</h3>
                  <p className="mt-1 text-xs text-slate-400">{pub.authors.join(", ")} — {pub.venue}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="rounded-md border border-slate-800 bg-[#020617] p-5">
              <h3 className="font-mono text-xs text-[#22D3EE] mb-4">LEADERSHIP &amp; FACULTY</h3>
              <div className="space-y-3">
                {TEAM_MEMBERS.filter((m) => m.featured).map((m) => (
                  <Link key={m.slug} href={`${basePath}/team/${m.slug}`} className="flex items-center gap-3 hover:text-[#22D3EE]">
                    <img src={m.image} alt={m.imageAlt} className="h-10 w-10 rounded-full border border-slate-700" />
                    <div>
                      <div className="text-xs font-bold text-white">{m.name}</div>
                      <div className="text-[11px] text-slate-400">{m.role}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-md border border-slate-800 bg-[#020617] p-5">
              <h3 className="font-mono text-xs text-[#818CF8] mb-4">UPCOMING EVENTS</h3>
              <div className="space-y-3">
                {EVENTS.slice(0, 3).map((ev) => (
                  <Link key={ev.slug} href={`${basePath}/events/${ev.slug}`} className="block border-b border-slate-800 pb-2.5 last:border-0">
                    <div className="font-mono text-[10px] text-[#22D3EE]">{ev.date}</div>
                    <div className="text-xs font-semibold text-white mt-0.5">{ev.title}</div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-md border border-slate-800 bg-[#020617] p-5">
              <h3 className="font-mono text-xs text-emerald-400 mb-4">LATEST NEWS &amp; PARTNERS</h3>
              <div className="space-y-3">
                {NEWS_ITEMS.slice(0, 2).map((n) => (
                  <Link key={n.slug} href={`${basePath}/news/${n.slug}`} className="block border-b border-slate-800 pb-2.5">
                    <div className="text-[10px] text-slate-400">{n.date}</div>
                    <div className="text-xs font-semibold text-white mt-0.5">{n.title}</div>
                  </Link>
                ))}
                <div className="pt-1 text-[11px] text-slate-400">
                  Partners: {COLLABORATORS.slice(0, 3).map((c) => c.name.split(" (")[0]).join(" • ")}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-md border border-cyan-500/30 bg-gradient-to-r from-[#0F172A] to-[#020617] p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-[var(--font-space-grotesk)] text-xl font-bold text-white">
                Initiate an Optical Research Collaboration
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Connect with our principal investigators or request core laboratory access.
              </p>
            </div>
            <Link
              href={`${basePath}/contact`}
              className="rounded-md bg-[#22D3EE] px-5 py-2.5 font-[var(--font-space-grotesk)] text-xs font-bold text-[#020617] hover:bg-[#67E8F9] shrink-0"
            >
              Contact Centre →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

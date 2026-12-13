"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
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

export function Theme7Home() {
  const basePath = "/theme-7";

  return (
    <div className="bg-[#F8FAFC] text-[#111827]">
      {/* Cinematic Full-Width Storytelling Hero */}
      <section className="relative bg-[#111827] text-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0369A1]/30 border border-[#38BDF8]/40 px-3.5 py-1 text-xs font-semibold text-[#38BDF8]">
              <PlayCircle className="h-3.5 w-3.5" />
              <span>Cinematic Research Narrative • Illustrative Demo</span>
            </div>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-6xl leading-[1.06]">
              Illuminating the Invisible Architecture of Living Tissue.
            </h1>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed">
              {CENTRE_INFO.vision}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={`${basePath}/research`}
                className="inline-flex items-center gap-2 rounded-md bg-[#0369A1] px-6 py-3 text-sm font-semibold text-white hover:bg-[#38BDF8] hover:text-[#111827] transition"
              >
                <span>Explore Scientific Chapters</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`${basePath}/gallery`}
                className="inline-flex items-center gap-2 rounded-md border border-slate-600 px-6 py-3 text-sm font-semibold text-slate-200 hover:border-[#38BDF8] transition"
              >
                <span>Optical Imaging Gallery</span>
              </Link>
            </div>
          </motion.div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 border-t border-slate-800 pt-8">
            {CENTRE_INFO.statistics.map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-extrabold text-[#38BDF8]">{s.value}</div>
                <div className="text-xs text-slate-300 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Image & Narrative Chapters (Signature of Theme 7) */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          {RESEARCH_AREAS.slice(0, 3).map((area, idx) => (
            <motion.div
              key={area.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center"
            >
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="overflow-hidden rounded-lg border border-slate-200 bg-[#111827] shadow-lg">
                  <img src={area.image} alt={area.imageAlt} className="w-full h-72 object-cover" />
                </div>
              </div>
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <span className="font-mono text-xs font-semibold text-[#0369A1]">
                  CHAPTER 0{idx + 1} • {area.metricsLabel}
                </span>
                <h2 className="mt-2 text-3xl font-extrabold text-[#111827]">{area.title}</h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">{area.fullDescription}</p>
                <Link
                  href={`${basePath}/research/${area.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0369A1] hover:underline"
                >
                  Read Research Chapter <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Remaining Research Areas, Projects & Technologies */}
      <section className="bg-white py-16 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-[#111827]">More Photonic Disciplines &amp; Projects</h2>
              <Link href={`${basePath}/projects`} className="text-xs font-semibold text-[#0369A1]">All Projects →</Link>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {RESEARCH_PROJECTS.slice(0, 3).map((p) => (
                <Link key={p.slug} href={`${basePath}/projects/${p.slug}`} className="rounded-md border border-slate-200 p-5 hover:border-[#0369A1] transition">
                  <div className="text-[11px] font-semibold text-[#0369A1]">{p.code} • {p.status}</div>
                  <h3 className="mt-1.5 text-base font-bold text-[#111827]">{p.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-600">{p.abstract}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="rounded-md border border-slate-200 p-5">
              <h3 className="text-sm font-bold text-[#111827] mb-3">Technologies ({TECHNOLOGIES.length})</h3>
              {TECHNOLOGIES.slice(0, 3).map((t) => (
                <div key={t.slug} className="border-b border-slate-100 py-2 last:border-0">
                  <div className="text-xs font-semibold">{t.title}</div>
                  <div className="text-[11px] text-[#0369A1]">TRL {t.trl} • {t.commercializationStatus}</div>
                </div>
              ))}
            </div>
            <div className="rounded-md border border-slate-200 p-5">
              <h3 className="text-sm font-bold text-[#111827] mb-3">Publications &amp; Labs</h3>
              {PUBLICATIONS.slice(0, 2).map((pub) => (
                <div key={pub.id} className="border-b border-slate-100 py-2">
                  <div className="text-xs font-semibold">{pub.title}</div>
                  <div className="text-[11px] text-slate-500">{pub.year} • {pub.venue}</div>
                </div>
              ))}
              <div className="pt-2 text-xs text-slate-600">
                {LABORATORIES.length} Core Labs • {TEAM_MEMBERS.length} Researchers
              </div>
            </div>
            <div className="rounded-md border border-slate-200 p-5">
              <h3 className="text-sm font-bold text-[#111827] mb-3">Events, News &amp; Partners</h3>
              {EVENTS.slice(0, 2).map((e) => (
                <Link key={e.slug} href={`${basePath}/events/${e.slug}`} className="block border-b border-slate-100 py-2 hover:text-[#0369A1]">
                  <div className="text-[11px] text-[#0369A1]">{e.date}</div>
                  <div className="text-xs font-semibold">{e.title}</div>
                </Link>
              ))}
              <div className="pt-2 text-xs text-slate-600">
                {NEWS_ITEMS.length} News Articles • {COLLABORATORS.length} Partners
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-[#111827] p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold">Connect with the Biophotonics Centre</h3>
              <p className="text-xs text-slate-300 mt-1">Explore collaborations, fellowships, and facility access.</p>
            </div>
            <Link href={`${basePath}/contact`} className="rounded-md bg-[#38BDF8] px-5 py-2.5 text-xs font-bold text-[#111827] hover:bg-sky-300 shrink-0">
              Get in Touch →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

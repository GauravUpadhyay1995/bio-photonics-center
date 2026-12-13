"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, HeartPulse, Microscope, ShieldCheck } from "lucide-react";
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

export function Theme3Home() {
  const basePath = "/theme-3";

  return (
    <div className="bg-white">
      {/* Biomedical Clean Hero */}
      <section className="bg-gradient-to-b from-[#F0FDFA] to-white py-16 lg:py-20 border-b border-teal-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CCFBF1] px-3.5 py-1 text-xs font-semibold text-[#064E3B]">
              <HeartPulse className="h-3.5 w-3.5 text-[#0D9488]" />
              Translational Biomedical Optics
            </span>
            <h1 className="mt-4 font-[var(--font-manrope)] text-3xl font-extrabold tracking-tight text-[#064E3B] sm:text-5xl leading-tight">
              Optical Diagnostics Built for Clinical Impact
            </h1>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              {CENTRE_INFO.vision}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`${basePath}/laboratories`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#064E3B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0D9488] transition"
              >
                <span>Explore Core Facilities</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`${basePath}/technologies`}
                className="inline-flex items-center gap-2 rounded-lg border border-[#0D9488] bg-white px-5 py-3 text-sm font-semibold text-[#064E3B] hover:bg-[#F0FDFA] transition"
              >
                <span>Clinical Technologies</span>
              </Link>
            </div>
          </motion.div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="rounded-lg border border-teal-100 bg-white p-3 shadow-xs">
              <img
                src="/images/science/biosensor-chip.svg"
                alt="Illustrative microfluidic plasmonic biosensor"
                className="w-full rounded"
              />
              <p className="mt-2 text-xs font-semibold text-[#064E3B]">Point-of-Care Biosensors</p>
            </div>
            <div className="rounded-lg border border-teal-100 bg-white p-3 shadow-xs mt-6">
              <img
                src="/images/science/fluorescence-microscopy.svg"
                alt="Illustrative fluorescence lifetime microscopy"
                className="w-full rounded"
              />
              <p className="mt-2 text-xs font-semibold text-[#064E3B]">Cellular FLIM Imaging</p>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Impact Stats */}
      <section className="py-10 bg-white border-b border-teal-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {CENTRE_INFO.statistics.map((s) => (
            <div key={s.label} className="rounded-lg bg-[#F0FDFA] p-5 border border-teal-100">
              <div className="font-[var(--font-manrope)] text-3xl font-extrabold text-[#0D9488]">
                {s.value}
              </div>
              <div className="mt-1 text-xs font-semibold text-[#064E3B]">{s.label}</div>
              <div className="text-[10px] text-slate-500">{s.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Laboratory Facilities Showcase (Prioritized in Theme 3) */}
      <section className="py-16 bg-[#F0FDFA]/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                Infrastructure
              </span>
              <h2 className="mt-1 font-[var(--font-manrope)] text-3xl font-bold text-[#064E3B]">
                Core Biomedical &amp; Optical Laboratories
              </h2>
            </div>
            <Link href={`${basePath}/laboratories`} className="text-sm font-semibold text-[#0D9488] hover:underline">
              All 4 Facilities →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {LABORATORIES.map((lab) => (
              <div key={lab.id} className="rounded-lg border border-teal-100 bg-white p-5 flex flex-col sm:flex-row gap-5">
                <img src={lab.image} alt={lab.imageAlt} className="h-32 w-full sm:w-40 rounded-md object-cover shrink-0" />
                <div>
                  <span className="inline-block rounded-full bg-[#CCFBF1] px-2.5 py-0.5 text-[10px] font-semibold text-[#064E3B]">
                    {lab.bookingStatus}
                  </span>
                  <h3 className="mt-2 font-[var(--font-manrope)] text-base font-bold text-[#064E3B]">
                    {lab.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">{lab.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Areas & Healthcare Impact */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-[var(--font-manrope)] text-3xl font-bold text-[#064E3B]">
              Biomedical Research Areas
            </h2>
            <Link href={`${basePath}/research`} className="text-sm font-semibold text-[#0D9488]">
              Explore All →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {RESEARCH_AREAS.map((area) => (
              <Link
                key={area.slug}
                href={`${basePath}/research/${area.slug}`}
                className="rounded-lg border border-teal-100 bg-white p-5 hover:border-[#0D9488] hover:shadow-sm transition"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#CCFBF1] text-[#064E3B] mb-3">
                  <Microscope className="h-4 w-4" />
                </div>
                <h3 className="font-[var(--font-manrope)] text-sm font-bold text-[#064E3B]">
                  {area.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 line-clamp-3">{area.shortDescription}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Translational Technologies & Projects */}
      <section className="py-16 bg-[#064E3B] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-[var(--font-manrope)] text-2xl font-bold mb-6 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#CCFBF1]" /> Translational Technologies
            </h2>
            <div className="space-y-3">
              {TECHNOLOGIES.slice(0, 4).map((t) => (
                <div key={t.slug} className="rounded-lg bg-white/10 p-4 border border-teal-700/60">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-sm">{t.title}</span>
                    <span className="rounded-full bg-[#CCFBF1] px-2.5 py-0.5 text-[10px] font-bold text-[#064E3B]">
                      TRL {t.trl}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-teal-100/80">{t.proposedSolution}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-[var(--font-manrope)] text-2xl font-bold mb-6">
              Active Clinical &amp; Lab Projects
            </h2>
            <div className="space-y-3">
              {RESEARCH_PROJECTS.slice(0, 4).map((p) => (
                <Link
                  key={p.slug}
                  href={`${basePath}/projects/${p.slug}`}
                  className="block rounded-lg bg-white/10 p-4 border border-teal-700/60 hover:bg-white/15 transition"
                >
                  <div className="text-[11px] text-[#CCFBF1]">{p.code} • {p.status}</div>
                  <div className="font-semibold text-sm mt-1">{p.title}</div>
                  <div className="text-xs text-teal-100/80 mt-1">PI: {p.principalInvestigator}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Publications, Team, Events, News, Collaborators */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-[var(--font-manrope)] text-2xl font-bold text-[#064E3B]">Featured Publications</h2>
                <Link href={`${basePath}/publications`} className="text-xs font-semibold text-[#0D9488]">All →</Link>
              </div>
              <div className="space-y-3">
                {PUBLICATIONS.filter((p) => p.featured).slice(0, 3).map((pub) => (
                  <div key={pub.id} className="rounded-lg border border-teal-100 p-4">
                    <div className="text-[11px] font-semibold text-[#0D9488]">{pub.year} • {pub.venue}</div>
                    <div className="text-sm font-bold text-[#064E3B] mt-1">{pub.title}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-[var(--font-manrope)] text-2xl font-bold text-[#064E3B]">Events &amp; News</h2>
                <Link href={`${basePath}/events`} className="text-xs font-semibold text-[#0D9488]">All →</Link>
              </div>
              <div className="space-y-3">
                {EVENTS.slice(0, 2).map((ev) => (
                  <Link key={ev.slug} href={`${basePath}/events/${ev.slug}`} className="block rounded-lg bg-[#F0FDFA] p-4 border border-teal-100">
                    <div className="text-[11px] font-semibold text-[#0D9488]">{ev.date} • {ev.type}</div>
                    <div className="text-sm font-bold text-[#064E3B] mt-0.5">{ev.title}</div>
                  </Link>
                ))}
                {NEWS_ITEMS.slice(0, 1).map((n) => (
                  <Link key={n.slug} href={`${basePath}/news/${n.slug}`} className="block rounded-lg border border-teal-100 p-4">
                    <div className="text-[11px] text-slate-500">{n.date} • {n.category}</div>
                    <div className="text-sm font-bold text-[#064E3B] mt-0.5">{n.title}</div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg bg-[#F0FDFA] border border-teal-200 p-6">
            <div>
              <h3 className="font-[var(--font-manrope)] text-lg font-bold text-[#064E3B]">
                Hospital &amp; Industry Partnerships ({COLLABORATORS.length} Active)
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Collaborating with {TEAM_MEMBERS.length} researchers and clinical institutions.
              </p>
            </div>
            <Link
              href={`${basePath}/contact`}
              className="rounded-lg bg-[#0D9488] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#064E3B]"
            >
              Partner With Us →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Calendar, FlaskConical, Award, ExternalLink } from "lucide-react";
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

export function Theme1Home() {
  const basePath = "/theme-1";

  return (
    <div>
      {/* Split-Layout Hero Section */}
      <section className="bg-[#0B1F3A] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="mb-4 inline-flex items-center gap-2 border-l-2 border-[#B99A54] pl-3 text-xs font-semibold uppercase tracking-widest text-[#B99A54]">
              <span>Centre for Biophotonics &amp; Optical Sciences</span>
            </div>
            <h1 className="font-[var(--font-playfair)] text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Advancing Light-Based Science for Biomedical Discovery
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              {CENTRE_INFO.vision}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={`${basePath}/research`}
                className="inline-flex items-center gap-2 rounded-sm bg-[#B99A54] px-6 py-3 text-sm font-semibold text-[#0B1F3A] transition hover:bg-[#cbb06e]"
              >
                <span>Explore Research Areas</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`${basePath}/publications`}
                className="inline-flex items-center gap-2 rounded-sm border border-slate-400/50 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#B99A54] hover:text-[#B99A54]"
              >
                <span>Scholarly Publications</span>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-sm border-2 border-[#B99A54]/60 bg-[#081629] p-3 shadow-xl">
              <img
                src="/images/science/oct-imaging.svg"
                alt="Illustrative schematic of swept-source OCT interferometry"
                className="w-full h-auto rounded-xs"
              />
              <div className="mt-3 flex items-center justify-between border-t border-slate-700/70 pt-2.5 text-[11px] text-slate-300">
                <span>Fig 1.1 — 1060 nm Swept-Source OCT Architecture</span>
                <span className="text-[#B99A54] font-mono">4.2 µm Axial</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Research Statistics Bar */}
      <section className="border-b border-slate-200 bg-[#F1F5F9]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 px-4 sm:grid-cols-4 sm:px-6 lg:px-8">
          {CENTRE_INFO.statistics.map((stat) => (
            <div key={stat.label} className="px-4 py-8 text-center">
              <div className="font-[var(--font-playfair)] text-3xl font-bold text-[#0B1F3A]">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-700">
                {stat.label}
              </div>
              <div className="mt-0.5 text-[10px] text-slate-500">{stat.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Centre Introduction & Director's Quote */}
      <section className="py-16 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-widest text-[#9A7B38]">
              Institutional Mandate
            </span>
            <h2 className="mt-2 font-[var(--font-playfair)] text-3xl font-bold text-[#0B1F3A]">
              Interdisciplinary Photonics from Benchtop to Bedside
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {CENTRE_INFO.mission}
            </p>
            <ul className="mt-6 space-y-2.5">
              {CENTRE_INFO.objectives.map((obj) => (
                <li key={obj} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#B99A54] shrink-0" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <blockquote className="h-full rounded-sm border-l-4 border-[#B99A54] bg-[#F1F5F9] p-7 flex flex-col justify-between">
              <p className="font-[var(--font-playfair)] text-lg italic leading-relaxed text-[#0B1F3A]">
                “{CENTRE_INFO.directorQuote}”
              </p>
              <footer className="mt-6 border-t border-slate-300 pt-4">
                <div className="text-sm font-bold text-[#0B1F3A]">{CENTRE_INFO.directorName}</div>
                <div className="text-xs text-slate-600">{CENTRE_INFO.directorTitle}</div>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Research Areas */}
      <section className="bg-[#F1F5F9] py-16 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#9A7B38]">
                Research Divisions
              </span>
              <h2 className="mt-1 font-[var(--font-playfair)] text-3xl font-bold text-[#0B1F3A]">
                Core Biophotonics Domains
              </h2>
            </div>
            <Link
              href={`${basePath}/research`}
              className="text-sm font-semibold text-[#0B1F3A] hover:text-[#9A7B38] inline-flex items-center gap-1"
            >
              View All 8 Areas <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {RESEARCH_AREAS.map((area) => (
              <Link
                key={area.slug}
                href={`${basePath}/research/${area.slug}`}
                className="group flex flex-col rounded-sm border border-slate-200 bg-white overflow-hidden transition hover:border-[#B99A54] hover:shadow-md"
              >
                <div className="h-36 bg-[#0B1F3A] overflow-hidden">
                  <img
                    src={area.image}
                    alt={area.imageAlt}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <span className="font-mono text-[10px] font-semibold uppercase text-[#9A7B38]">
                    {area.metricsLabel}
                  </span>
                  <h3 className="mt-1 font-[var(--font-playfair)] text-base font-bold text-[#0B1F3A] group-hover:text-[#9A7B38]">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 line-clamp-3 flex-1">
                    {area.shortDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects & Technologies */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-[var(--font-playfair)] text-2xl font-bold text-[#0B1F3A]">
                  Featured Research Projects
                </h2>
                <Link href={`${basePath}/projects`} className="text-xs font-semibold text-[#9A7B38] hover:underline">
                  All Projects →
                </Link>
              </div>
              <div className="space-y-4">
                {RESEARCH_PROJECTS.slice(0, 4).map((proj) => (
                  <Link
                    key={proj.slug}
                    href={`${basePath}/projects/${proj.slug}`}
                    className="block rounded-sm border border-slate-200 p-5 hover:border-[#0B1F3A] transition"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-slate-500">{proj.code}</span>
                      <span className="rounded-sm bg-[#F1F5F9] px-2.5 py-0.5 text-[11px] font-semibold text-[#0B1F3A]">
                        {proj.status}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-[#0B1F3A]">{proj.title}</h3>
                    <p className="mt-1.5 text-xs text-slate-600">{proj.abstract}</p>
                    <div className="mt-3 text-[11px] text-slate-500">
                      PI: <strong className="text-slate-700">{proj.principalInvestigator}</strong> • {proj.duration}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-[var(--font-playfair)] text-2xl font-bold text-[#0B1F3A]">
                  Translational Technologies
                </h2>
                <Link href={`${basePath}/technologies`} className="text-xs font-semibold text-[#9A7B38] hover:underline">
                  TRL Pipeline →
                </Link>
              </div>
              <div className="space-y-3">
                {TECHNOLOGIES.slice(0, 4).map((tech) => (
                  <div key={tech.slug} className="rounded-sm border border-slate-200 bg-[#F1F5F9]/60 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0B1F3A]">{tech.title}</span>
                      <span className="rounded-sm bg-[#0B1F3A] px-2 py-0.5 font-mono text-[10px] text-[#B99A54]">
                        TRL {tech.trl}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600">{tech.proposedSolution}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Publications */}
      <section className="bg-[#0B1F3A] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#B99A54]">
                Scholarly Output
              </span>
              <h2 className="mt-1 font-[var(--font-playfair)] text-3xl font-bold">
                Selected Peer-Reviewed Publications
              </h2>
            </div>
            <Link href={`${basePath}/publications`} className="text-sm font-semibold text-[#B99A54] hover:underline">
              Browse Full Archive →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {PUBLICATIONS.filter((p) => p.featured).map((pub) => (
              <div key={pub.id} className="rounded-sm border border-slate-700 bg-[#10294B] p-5">
                <div className="flex items-center justify-between text-xs text-[#B99A54]">
                  <span className="font-semibold">{pub.type}</span>
                  <span className="font-mono">{pub.year} • {pub.demoReferenceId}</span>
                </div>
                <h3 className="mt-2 font-[var(--font-playfair)] text-base font-bold leading-snug text-white">
                  {pub.title}
                </h3>
                <p className="mt-2 text-xs text-slate-300">{pub.authors.join(", ")}</p>
                <p className="mt-1 text-xs italic text-slate-400">{pub.venue}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Labs, Team, Events & News */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Labs */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-[var(--font-playfair)] text-2xl font-bold text-[#0B1F3A] flex items-center gap-2">
                <FlaskConical className="h-5 w-5 text-[#B99A54]" /> Core Laboratory Facilities
              </h2>
              <Link href={`${basePath}/laboratories`} className="text-xs font-semibold text-[#9A7B38] hover:underline">
                Explore Facilities →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {LABORATORIES.map((lab) => (
                <div key={lab.id} className="rounded-sm border border-slate-200 p-4">
                  <img src={lab.image} alt={lab.imageAlt} className="h-28 w-full object-cover rounded-xs mb-3" />
                  <h3 className="text-sm font-bold text-[#0B1F3A]">{lab.shortName}</h3>
                  <p className="mt-1 text-xs text-slate-600 line-clamp-2">{lab.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Faculty */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-[var(--font-playfair)] text-2xl font-bold text-[#0B1F3A] flex items-center gap-2">
                <Award className="h-5 w-5 text-[#B99A54]" /> Principal Investigators &amp; Leadership
              </h2>
              <Link href={`${basePath}/team`} className="text-xs font-semibold text-[#9A7B38] hover:underline">
                Full Team Directory →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {TEAM_MEMBERS.filter((m) => m.featured).map((member) => (
                <Link
                  key={member.slug}
                  href={`${basePath}/team/${member.slug}`}
                  className="rounded-sm border border-slate-200 p-4 text-center hover:border-[#B99A54] transition"
                >
                  <img
                    src={member.image}
                    alt={member.imageAlt}
                    className="mx-auto h-20 w-20 rounded-full border-2 border-[#B99A54]/60"
                  />
                  <h3 className="mt-3 text-sm font-bold text-[#0B1F3A]">{member.name}</h3>
                  <p className="mt-0.5 text-xs text-slate-600">{member.role}</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Events & News */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-[var(--font-playfair)] text-2xl font-bold text-[#0B1F3A] flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-[#B99A54]" /> Upcoming Events
                </h2>
                <Link href={`${basePath}/events`} className="text-xs font-semibold text-[#9A7B38] hover:underline">
                  All Events →
                </Link>
              </div>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-sm">
                {EVENTS.slice(0, 3).map((ev) => (
                  <Link key={ev.slug} href={`${basePath}/events/${ev.slug}`} className="block p-4 hover:bg-[#F1F5F9]">
                    <div className="text-xs font-semibold text-[#9A7B38]">{ev.date} • {ev.type}</div>
                    <div className="mt-1 text-sm font-bold text-[#0B1F3A]">{ev.title}</div>
                    <div className="mt-1 text-xs text-slate-600">{ev.venue}</div>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-[var(--font-playfair)] text-2xl font-bold text-[#0B1F3A] flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-[#B99A54]" /> Latest News &amp; Notices
                </h2>
                <Link href={`${basePath}/news`} className="text-xs font-semibold text-[#9A7B38] hover:underline">
                  All News →
                </Link>
              </div>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-sm">
                {NEWS_ITEMS.slice(0, 3).map((item) => (
                  <Link key={item.slug} href={`${basePath}/news/${item.slug}`} className="block p-4 hover:bg-[#F1F5F9]">
                    <div className="text-xs text-slate-500">{item.date} • {item.category}</div>
                    <div className="mt-1 text-sm font-bold text-[#0B1F3A]">{item.title}</div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collaborations & CTA */}
      <section className="bg-[#F1F5F9] py-14 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-xs font-bold uppercase tracking-widest text-slate-500 mb-6">
            Illustrative Academic, Clinical &amp; Funding Partners
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COLLABORATORS.map((col) => (
              <div key={col.id} className="rounded-sm border border-slate-200 bg-white p-4">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[#9A7B38]">
                  {col.type}
                </div>
                <div className="mt-1 text-sm font-bold text-[#0B1F3A]">{col.name}</div>
                <div className="mt-1 text-xs text-slate-600">{col.location}</div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-sm bg-[#0B1F3A] p-8 text-white flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h3 className="font-[var(--font-playfair)] text-2xl font-bold">
                Collaborate with the Biophotonics Centre
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Inquire about joint research grants, clinical validation, or core facility access.
              </p>
            </div>
            <Link
              href={`${basePath}/contact`}
              className="inline-flex items-center gap-2 rounded-sm bg-[#B99A54] px-6 py-3 text-sm font-semibold text-[#0B1F3A] hover:bg-[#cbb06e] shrink-0"
            >
              <span>Contact Enquiries Desk</span>
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

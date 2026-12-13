"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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

export function Theme4Home() {
  const basePath = "/theme-4";

  return (
    <div className="bg-white text-[#171717]">
      {/* Swiss Editorial Hero */}
      <section className="border-b border-[#E5E5E5] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              <div className="font-mono text-xs uppercase tracking-widest text-[#2563EB]">
                00 / BIOPHOTONICS RESEARCH INSTITUTE
              </div>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#171717] sm:text-5xl lg:text-6xl leading-[1.06]">
                Precision Optical Science for Biomedical Discovery.
              </h1>
              <p className="mt-6 max-w-xl text-base text-neutral-600 leading-relaxed">
                {CENTRE_INFO.vision}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={`${basePath}/publications`}
                  className="bg-[#171717] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#2563EB] transition"
                >
                  Browse Publications
                </Link>
                <Link
                  href={`${basePath}/research`}
                  className="border border-[#171717] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#171717] hover:bg-neutral-100 transition"
                >
                  Research Areas
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 border border-[#E5E5E5] p-3 bg-neutral-50">
              <img
                src="/images/science/raman-spectrum.svg"
                alt="Illustrative Raman vibrational spectroscopy plot"
                className="w-full"
              />
              <div className="mt-2 flex justify-between font-mono text-[10px] text-neutral-500">
                <span>FIG 01 — 785 nm CONFOCAL RAMAN</span>
                <span>ILLUSTRATIVE DATA</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Monochrome Key Figures */}
      <section className="border-b border-[#E5E5E5]">
        <div className="mx-auto max-w-7xl grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E5E5E5]">
          {CENTRE_INFO.statistics.map((s, idx) => (
            <div key={s.label} className="p-8">
              <div className="font-mono text-[10px] text-neutral-400">0{idx + 1}</div>
              <div className="mt-2 text-3xl font-semibold tracking-tight text-[#171717]">{s.value}</div>
              <div className="mt-1 text-xs font-medium text-neutral-700">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Publication-First Section (Prioritized in Theme 4) */}
      <section className="border-b border-[#E5E5E5] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="font-mono text-xs text-[#2563EB]">01 / SCHOLARLY RECORD</span>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight">Selected Publications</h2>
            </div>
            <Link href={`${basePath}/publications`} className="text-xs font-semibold text-[#2563EB] hover:underline">
              Full Archive ({PUBLICATIONS.length}) →
            </Link>
          </div>
          <div className="divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
            {PUBLICATIONS.slice(0, 5).map((pub) => (
              <div key={pub.id} className="py-5 grid grid-cols-1 gap-2 md:grid-cols-12 items-baseline">
                <div className="md:col-span-2 font-mono text-xs text-neutral-500">
                  {pub.year} • {pub.type}
                </div>
                <div className="md:col-span-7">
                  <h3 className="text-sm font-semibold text-[#171717]">{pub.title}</h3>
                  <p className="text-xs text-neutral-500 mt-1">{pub.authors.join(", ")}</p>
                </div>
                <div className="md:col-span-3 md:text-right text-xs text-neutral-600 italic">
                  {pub.venue}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Asymmetric Research Areas Grid */}
      <section className="border-b border-[#E5E5E5] py-16 bg-neutral-50/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="font-mono text-xs text-[#2563EB]">02 / RESEARCH DIVISIONS</span>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight">Core Research Areas</h2>
            </div>
            <Link href={`${basePath}/research`} className="text-xs font-semibold text-[#2563EB] hover:underline">
              All 8 Divisions →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E5E5E5]">
            {RESEARCH_AREAS.map((area, i) => (
              <Link
                key={area.slug}
                href={`${basePath}/research/${area.slug}`}
                className="group border-r border-b border-[#E5E5E5] bg-white p-6 hover:bg-neutral-50 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between font-mono text-[10px] text-neutral-400">
                    <span>0{i + 1}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400 group-hover:text-[#2563EB]" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#171717] group-hover:text-[#2563EB]">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-xs text-neutral-600 leading-relaxed">
                    {area.shortDescription}
                  </p>
                </div>
                <div className="mt-4 font-mono text-[10px] text-neutral-500">{area.metricsLabel}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Projects, Labs, Technologies */}
      <section className="border-b border-[#E5E5E5] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="font-mono text-xs text-[#2563EB]">03 / ACTIVE PROGRAMS</span>
            <h2 className="mt-1 text-2xl font-semibold mb-6">Research Projects</h2>
            <div className="space-y-4">
              {RESEARCH_PROJECTS.slice(0, 3).map((p) => (
                <Link key={p.slug} href={`${basePath}/projects/${p.slug}`} className="block border border-[#E5E5E5] p-5 hover:border-[#171717] transition">
                  <div className="flex justify-between font-mono text-[10px] text-neutral-500">
                    <span>{p.code}</span>
                    <span>{p.status}</span>
                  </div>
                  <h3 className="mt-2 text-sm font-semibold text-[#171717]">{p.title}</h3>
                  <p className="mt-1 text-xs text-neutral-600">{p.abstract}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="font-mono text-xs text-[#2563EB]">04 / INFRASTRUCTURE &amp; TRL</span>
            <h2 className="mt-1 text-2xl font-semibold mb-6">Facilities &amp; Technologies</h2>
            <div className="space-y-4">
              {LABORATORIES.slice(0, 2).map((lab) => (
                <div key={lab.id} className="border border-[#E5E5E5] p-5">
                  <div className="text-xs font-semibold text-[#171717]">{lab.name}</div>
                  <p className="mt-1 text-xs text-neutral-600">{lab.description}</p>
                </div>
              ))}
              {TECHNOLOGIES.slice(0, 2).map((t) => (
                <div key={t.slug} className="border border-[#E5E5E5] p-5 flex justify-between items-center">
                  <div>
                    <div className="text-xs font-semibold text-[#171717]">{t.title}</div>
                    <div className="text-[11px] text-neutral-500">{t.commercializationStatus}</div>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#2563EB]">TRL {t.trl}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team, Events, News, Collaborators */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-neutral-500 mb-4">Leadership</h3>
            <div className="space-y-3">
              {TEAM_MEMBERS.filter((m) => m.featured).map((m) => (
                <Link key={m.slug} href={`${basePath}/team/${m.slug}`} className="block border-b border-[#E5E5E5] pb-2 hover:text-[#2563EB]">
                  <div className="text-sm font-semibold">{m.name}</div>
                  <div className="text-xs text-neutral-500">{m.role}</div>
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-neutral-500 mb-4">Events &amp; News</h3>
            <div className="space-y-3">
              {EVENTS.slice(0, 2).map((e) => (
                <Link key={e.slug} href={`${basePath}/events/${e.slug}`} className="block border-b border-[#E5E5E5] pb-2 hover:text-[#2563EB]">
                  <div className="font-mono text-[10px] text-[#2563EB]">{e.date}</div>
                  <div className="text-sm font-semibold">{e.title}</div>
                </Link>
              ))}
              {NEWS_ITEMS.slice(0, 1).map((n) => (
                <Link key={n.slug} href={`${basePath}/news/${n.slug}`} className="block border-b border-[#E5E5E5] pb-2 hover:text-[#2563EB]">
                  <div className="font-mono text-[10px] text-neutral-500">{n.date}</div>
                  <div className="text-sm font-semibold">{n.title}</div>
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-neutral-500 mb-4">Collaborators &amp; Contact</h3>
            <ul className="space-y-2 text-xs text-neutral-600 mb-6">
              {COLLABORATORS.slice(0, 4).map((c) => (
                <li key={c.id} className="border-b border-[#E5E5E5] pb-1.5">{c.name}</li>
              ))}
            </ul>
            <Link href={`${basePath}/contact`} className="inline-block border border-[#171717] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-[#171717] hover:text-white transition">
              Contact Centre →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

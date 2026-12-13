"use client";

import React from "react";
import Link from "next/link";
import { FileText, Bell, Users, ArrowRight } from "lucide-react";
import {
  CENTRE_INFO,
  RESEARCH_AREAS,
  RESEARCH_PROJECTS,
  PUBLICATIONS,
  LABORATORIES,
  TEAM_MEMBERS,
  EVENTS,
  NEWS_ITEMS,
  DOCUMENTS,
  COLLABORATORS,
} from "@/data";

export function Theme6Home() {
  const basePath = "/theme-6";

  return (
    <div className="bg-[#FFFBEB]">
      {/* Formal Banner + Notice Board Split (Unique to Theme 6) */}
      <section className="bg-white border-b border-amber-200 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="text-xs font-bold uppercase tracking-widest text-[#B45309]">
              National &amp; Academic Research Centre
            </div>
            <h1 className="mt-2 font-[var(--font-merriweather)] text-3xl font-bold text-[#7F1D1D] sm:text-4xl leading-snug">
              Dedicated to Foundational &amp; Translational Biophotonics Research
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-stone-700">
              {CENTRE_INFO.vision}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`${basePath}/about`}
                className="rounded-sm bg-[#7F1D1D] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#991B1B]"
              >
                About the Institution
              </Link>
              <Link
                href={`${basePath}/documents`}
                className="rounded-sm border border-[#B45309] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#7F1D1D] hover:bg-amber-50"
              >
                Official Documents
              </Link>
            </div>
          </div>

          {/* Prominent Official Notice Board */}
          <div className="lg:col-span-5 rounded-sm border-2 border-[#7F1D1D] bg-[#FFFBEB] p-5">
            <div className="flex items-center justify-between border-b border-amber-300 pb-3 mb-3">
              <h2 className="font-[var(--font-merriweather)] text-sm font-bold text-[#7F1D1D] flex items-center gap-2">
                <Bell className="h-4 w-4 text-[#B45309]" /> Official Notices &amp; Circulars
              </h2>
              <Link href={`${basePath}/news`} className="text-xs font-semibold text-[#B45309] hover:underline">
                View All
              </Link>
            </div>
            <div className="space-y-3">
              {NEWS_ITEMS.slice(0, 4).map((n) => (
                <Link key={n.slug} href={`${basePath}/news/${n.slug}`} className="block border-b border-amber-200/80 pb-2.5 last:border-0">
                  <div className="flex items-center justify-between text-[10px] font-semibold text-[#B45309]">
                    <span>{n.category}</span>
                    <span>{n.date}</span>
                  </div>
                  <div className="mt-0.5 text-xs font-semibold text-stone-900 hover:text-[#7F1D1D]">
                    {n.title}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Director's Message & Governance */}
      <section className="py-14 border-b border-amber-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-sm border border-amber-200 bg-white p-7">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B45309]">
              From the Director’s Desk
            </span>
            <h2 className="mt-1 font-[var(--font-merriweather)] text-2xl font-bold text-[#7F1D1D]">
              Leadership Message
            </h2>
            <p className="mt-4 font-[var(--font-merriweather)] text-sm italic leading-relaxed text-stone-700">
              “{CENTRE_INFO.directorQuote}”
            </p>
            <div className="mt-5 flex items-center gap-3 border-t border-amber-100 pt-4">
              <img
                src="/images/science/researcher-avatar-1.svg"
                alt={CENTRE_INFO.directorName}
                className="h-12 w-12 rounded-full border border-[#B45309]"
              />
              <div>
                <div className="text-sm font-bold text-[#7F1D1D]">{CENTRE_INFO.directorName}</div>
                <div className="text-xs text-stone-600">{CENTRE_INFO.directorTitle}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-sm border border-amber-200 bg-white p-7">
            <h2 className="font-[var(--font-merriweather)] text-xl font-bold text-[#7F1D1D] flex items-center gap-2 mb-4">
              <Users className="h-5 w-5 text-[#B45309]" /> Governance &amp; Committees
            </h2>
            <div className="space-y-4">
              {CENTRE_INFO.committees.map((c) => (
                <div key={c.name} className="border-b border-amber-100 pb-3 last:border-0">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#B45309]">
                    {c.name}
                  </div>
                  <ul className="mt-1.5 space-y-1 text-xs text-stone-700">
                    {c.members.map((m) => (
                      <li key={m}>• {m}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Research Divisions & Stats */}
      <section className="py-14 bg-white border-b border-amber-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 mb-12">
            {CENTRE_INFO.statistics.map((s) => (
              <div key={s.label} className="rounded-sm border border-amber-200 bg-[#FFFBEB] p-5 text-center">
                <div className="font-[var(--font-merriweather)] text-2xl font-bold text-[#7F1D1D]">{s.value}</div>
                <div className="mt-1 text-xs font-semibold text-stone-800">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mb-6">
            <h2 className="font-[var(--font-merriweather)] text-2xl font-bold text-[#7F1D1D]">
              Research Divisions
            </h2>
            <Link href={`${basePath}/research`} className="text-xs font-bold text-[#B45309] hover:underline">
              All 8 Divisions →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RESEARCH_AREAS.map((area) => (
              <Link
                key={area.slug}
                href={`${basePath}/research/${area.slug}`}
                className="rounded-sm border border-amber-200 bg-[#FFFBEB]/50 p-4 hover:border-[#7F1D1D] transition"
              >
                <h3 className="font-[var(--font-merriweather)] text-sm font-bold text-[#7F1D1D]">{area.title}</h3>
                <p className="mt-1.5 text-xs text-stone-600 line-clamp-3">{area.shortDescription}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Structured Documents & Publications */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="rounded-sm border border-amber-200 bg-white p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-[var(--font-merriweather)] text-xl font-bold text-[#7F1D1D] flex items-center gap-2">
                <FileText className="h-5 w-5 text-[#B45309]" /> Official Documents &amp; Reports
              </h2>
              <Link href={`${basePath}/documents`} className="text-xs font-semibold text-[#B45309]">All →</Link>
            </div>
            <div className="divide-y divide-amber-100">
              {DOCUMENTS.slice(0, 4).map((doc) => (
                <div key={doc.id} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold text-stone-900">{doc.title}</div>
                    <div className="text-[11px] text-stone-500">{doc.category} • {doc.fileSize}</div>
                  </div>
                  {doc.isNew && (
                    <span className="rounded-sm bg-[#7F1D1D] px-2 py-0.5 text-[10px] font-bold text-white shrink-0">
                      NEW
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-sm border border-amber-200 bg-white p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-[var(--font-merriweather)] text-xl font-bold text-[#7F1D1D]">
                Selected Publications &amp; Projects
              </h2>
              <Link href={`${basePath}/publications`} className="text-xs font-semibold text-[#B45309]">Archive →</Link>
            </div>
            <div className="space-y-3">
              {PUBLICATIONS.slice(0, 3).map((pub) => (
                <div key={pub.id} className="border-b border-amber-100 pb-2.5">
                  <div className="text-[11px] font-semibold text-[#B45309]">{pub.year} • {pub.venue}</div>
                  <div className="text-xs font-bold text-stone-900 mt-0.5">{pub.title}</div>
                </div>
              ))}
              <div className="pt-1 text-xs text-stone-600">
                Active Projects: {RESEARCH_PROJECTS.length} • Labs: {LABORATORIES.length} • Faculty &amp; Scholars: {TEAM_MEMBERS.length} • Events: {EVENTS.length} • Partners: {COLLABORATORS.length}
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10">
          <div className="rounded-sm bg-[#7F1D1D] p-7 text-[#FFFBEB] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-[var(--font-merriweather)] text-xl font-bold">Academic &amp; Institutional Enquiries</h3>
              <p className="text-xs text-amber-100 mt-1">Contact the administration office for fellowships, facility bookings, or collaborations.</p>
            </div>
            <Link href={`${basePath}/contact`} className="inline-flex items-center gap-2 rounded-sm bg-[#B45309] px-5 py-2.5 text-xs font-bold text-white hover:bg-amber-600 shrink-0">
              <span>Contact Office</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

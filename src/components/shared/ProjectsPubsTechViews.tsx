"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { THEME_TOKENS } from "@/config/theme-styles";
import { RESEARCH_PROJECTS, PUBLICATIONS, PATENTS, TECHNOLOGIES } from "@/data";
import { InternalPageHeader } from "./InternalPageHeader";
import type { ThemeId } from "@/types";

export function ProjectsView({ themeId }: { themeId: ThemeId }) {
  const t = THEME_TOKENS[themeId];
  const basePath = `/${themeId}`;
  const [status, setStatus] = useState<string>("All");

  const filtered = RESEARCH_PROJECTS.filter(
    (p) => status === "All" || p.status === status
  );

  return (
    <div className={`${t.pageBg} ${t.fontBody}`}>
      <InternalPageHeader
        themeId={themeId}
        title="Research Projects"
        subtitle="Ongoing, completed, and upcoming funded research programs (illustrative demonstration records)."
        breadcrumbs={[{ label: "Home", href: basePath }, { label: "Research Projects" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap gap-2">
          {["All", "Ongoing", "Completed", "Upcoming"].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(s)}
              className={`rounded px-3.5 py-1.5 text-xs font-semibold transition ${
                status === s ? t.pillActiveClass : t.pillClass
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((proj) => (
            <Link key={proj.slug} href={`${basePath}/projects/${proj.slug}`} className={`${t.cardClass} p-6 block hover:opacity-95`}>
              <div className="flex items-center justify-between text-xs">
                <span className={`font-mono ${t.accentText}`}>{proj.code}</span>
                <span className={`rounded px-2 py-0.5 text-[11px] font-semibold ${t.pillClass}`}>{proj.status}</span>
              </div>
              <h2 className={`${t.fontHeading} mt-2 text-lg font-bold ${t.textPrimary}`}>{proj.title}</h2>
              <p className={`mt-2 text-xs ${t.textMuted}`}>{proj.abstract}</p>
              <div className={`mt-4 pt-3 border-t ${t.borderClass} text-xs ${t.textMuted}`}>
                PI: <strong className={t.textPrimary}>{proj.principalInvestigator}</strong> • {proj.duration}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectDetailView({ themeId, slug }: { themeId: ThemeId; slug: string }) {
  const t = THEME_TOKENS[themeId];
  const basePath = `/${themeId}`;
  const proj = RESEARCH_PROJECTS.find((p) => p.slug === slug) ?? RESEARCH_PROJECTS[0];

  return (
    <div className={`${t.pageBg} ${t.fontBody}`}>
      <InternalPageHeader
        themeId={themeId}
        title={proj.title}
        subtitle={`${proj.code} • ${proj.status} (${proj.duration})`}
        breadcrumbs={[
          { label: "Home", href: basePath },
          { label: "Research Projects", href: `${basePath}/projects` },
          { label: proj.code },
        ]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-6">
          <img src={proj.image} alt={proj.imageAlt} className="w-full max-h-72 object-cover rounded-md" />
          <div className={`${t.cardClass} p-6`}>
            <h2 className={`${t.fontHeading} text-xl font-bold ${t.textPrimary}`}>Project Overview</h2>
            <p className={`mt-3 text-sm ${t.textMuted} leading-relaxed`}>{proj.detailedDescription}</p>
          </div>
          <div className={`${t.cardClass} p-6`}>
            <h3 className={`${t.fontHeading} text-lg font-bold ${t.textPrimary}`}>Objectives &amp; Outcomes</h3>
            <ul className={`mt-3 space-y-2 text-sm ${t.textMuted}`}>
              {proj.objectives.map((o) => <li key={o}>• {o}</li>)}
            </ul>
            <div className={`mt-4 pt-4 border-t ${t.borderClass}`}>
              <div className={`text-xs font-bold uppercase ${t.accentText} mb-2`}>Key Outcomes</div>
              <ul className={`space-y-1.5 text-sm ${t.textMuted}`}>
                {proj.outcomes.map((o) => <li key={o}>✓ {o}</li>)}
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <div className={`${t.cardClass} p-6 space-y-3 text-xs`}>
            <div>
              <div className={`font-bold uppercase ${t.accentText}`}>Principal Investigator</div>
              <div className={`mt-0.5 text-sm font-semibold ${t.textPrimary}`}>{proj.principalInvestigator}</div>
            </div>
            <div>
              <div className={`font-bold uppercase ${t.accentText}`}>Co-Investigators</div>
              <div className={`mt-0.5 ${t.textMuted}`}>{proj.coInvestigators.join(", ")}</div>
            </div>
            <div>
              <div className={`font-bold uppercase ${t.accentText}`}>Funding Partner</div>
              <div className={`mt-0.5 ${t.textMuted}`}>{proj.fundingPartner}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PublicationsView({ themeId }: { themeId: ThemeId }) {
  const t = THEME_TOKENS[themeId];
  const basePath = `/${themeId}`;
  const [yearFilter, setYearFilter] = useState<string>("All");
  const [typeFilter, setTypeFilter] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 6;

  const filtered = PUBLICATIONS.filter((p) => {
    const matchYear = yearFilter === "All" || p.year.toString() === yearFilter;
    const matchType = typeFilter === "All" || p.type === typeFilter;
    const matchQ =
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.authors.some((a) => a.toLowerCase().includes(query.toLowerCase()));
    return matchYear && matchType && matchQ;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className={`${t.pageBg} ${t.fontBody}`}>
      <InternalPageHeader
        themeId={themeId}
        title="Publications"
        subtitle="Illustrative scholarly articles, conference papers, reviews, and book chapters."
        breadcrumbs={[{ label: "Home", href: basePath }, { label: "Publications" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative max-w-sm w-full">
            <Search className={`h-4 w-4 absolute left-3 top-2.5 ${t.textMuted}`} />
            <input
              type="search"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1); }}
              placeholder="Search title or author..."
              aria-label="Search publications"
              className={`w-full rounded-md border pl-9 pr-4 py-2 text-sm outline-none ${t.inputClass}`}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {["All", "2026", "2025", "2024", "2023"].map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => { setYearFilter(yr); setPage(1); }}
                className={`rounded px-3 py-1.5 text-xs font-semibold ${yearFilter === yr ? t.pillActiveClass : t.pillClass}`}
              >
                {yr}
              </button>
            ))}
            {["All", "Journal Article", "Conference Paper"].map((tp) => (
              <button
                key={tp}
                type="button"
                onClick={() => { setTypeFilter(tp); setPage(1); }}
                className={`rounded px-3 py-1.5 text-xs font-semibold ${typeFilter === tp ? t.pillActiveClass : t.pillClass}`}
              >
                {tp === "All" ? "All Types" : tp}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {paginated.map((pub) => (
            <article key={pub.id} className={`${t.cardClass} p-5`}>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className={`font-semibold ${t.accentText}`}>{pub.type} • {pub.year}</span>
                <span className={`font-mono ${t.textMuted}`}>{pub.demoReferenceId}</span>
              </div>
              <h2 className={`${t.fontHeading} mt-1.5 text-base font-bold ${t.textPrimary}`}>{pub.title}</h2>
              <p className={`mt-1 text-xs ${t.textMuted}`}>{pub.authors.join(", ")} — <span className="italic">{pub.venue}</span></p>
              <p className={`mt-2 text-xs ${t.textMuted}`}>{pub.abstract}</p>
            </article>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-8 flex items-center justify-between text-xs">
          <span className={t.textMuted}>
            Showing {paginated.length} of {filtered.length} illustrative publications
          </span>
          <div className="flex gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPage(p)}
                className={`rounded px-3 py-1.5 font-semibold ${page === p ? t.pillActiveClass : t.pillClass}`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function PatentsView({ themeId }: { themeId: ThemeId }) {
  const t = THEME_TOKENS[themeId];
  const basePath = `/${themeId}`;

  return (
    <div className={`${t.pageBg} ${t.fontBody}`}>
      <InternalPageHeader
        themeId={themeId}
        title="Patents & Innovations"
        subtitle="Illustrative intellectual property portfolio (demo filing codes; no real granted patent numbers)."
        breadcrumbs={[{ label: "Home", href: basePath }, { label: "Patents" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-4">
        {PATENTS.map((pat) => (
          <div key={pat.id} className={`${t.cardClass} p-6`}>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className={`font-mono ${t.accentText}`}>{pat.demoFilingCode}</span>
              <span className={`rounded px-2.5 py-0.5 font-semibold ${t.pillClass}`}>{pat.status}</span>
            </div>
            <h2 className={`${t.fontHeading} mt-2 text-lg font-bold ${t.textPrimary}`}>{pat.title}</h2>
            <p className={`mt-2 text-xs ${t.textMuted}`}>{pat.abstract}</p>
            <div className={`mt-3 text-xs ${t.textMuted}`}>
              Inventors: <strong className={t.textPrimary}>{pat.inventors.join(", ")}</strong> • {pat.jurisdiction} ({pat.year})
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TechnologiesView({ themeId }: { themeId: ThemeId }) {
  const t = THEME_TOKENS[themeId];
  const basePath = `/${themeId}`;

  return (
    <div className={`${t.pageBg} ${t.fontBody}`}>
      <InternalPageHeader
        themeId={themeId}
        title="Technologies & TRL Pipeline"
        subtitle="Translational biophotonics prototypes rated on Technology Readiness Levels (TRL 1–9)."
        breadcrumbs={[{ label: "Home", href: basePath }, { label: "Technologies & TRL" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {TECHNOLOGIES.map((tech) => (
          <div key={tech.slug} className={`${t.cardClass} p-6 flex flex-col justify-between`}>
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className={`rounded px-2.5 py-0.5 font-mono text-xs font-bold ${t.pillActiveClass}`}>
                  TRL {tech.trl} / 9
                </span>
                <span className={`text-xs font-semibold ${t.accentText}`}>{tech.commercializationStatus}</span>
              </div>
              <h2 className={`${t.fontHeading} text-lg font-bold ${t.textPrimary}`}>{tech.title}</h2>
              <p className={`mt-2 text-xs ${t.textMuted}`}><strong>Challenge:</strong> {tech.problemStatement}</p>
              <p className={`mt-1.5 text-xs ${t.textMuted}`}><strong>Solution:</strong> {tech.proposedSolution}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {tech.applications.map((app) => (
                <span key={app} className={`rounded px-2 py-0.5 text-[11px] ${t.pillClass}`}>{app}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

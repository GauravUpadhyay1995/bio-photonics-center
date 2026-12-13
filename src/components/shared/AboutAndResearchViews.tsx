"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { THEME_TOKENS } from "@/config/theme-styles";
import { CENTRE_INFO, RESEARCH_AREAS, RESEARCH_PROJECTS, TEAM_MEMBERS } from "@/data";
import { InternalPageHeader } from "./InternalPageHeader";
import type { ThemeId } from "@/types";

export function AboutView({ themeId }: { themeId: ThemeId }) {
  const t = THEME_TOKENS[themeId];
  const basePath = `/${themeId}`;

  return (
    <div className={`${t.pageBg} ${t.fontBody}`}>
      <InternalPageHeader
        themeId={themeId}
        title="About the Centre"
        subtitle="Interdisciplinary leadership in optical physics, biomedical imaging, and clinical photonics translation."
        breadcrumbs={[{ label: "Home", href: basePath }, { label: "About Us" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className={`${t.cardClass} p-6`}>
              <h2 className={`${t.fontHeading} text-xl font-bold ${t.textPrimary}`}>Vision &amp; Mission</h2>
              <p className={`mt-3 text-sm ${t.textMuted} leading-relaxed`}>
                <strong>Vision:</strong> {CENTRE_INFO.vision}
              </p>
              <p className={`mt-3 text-sm ${t.textMuted} leading-relaxed`}>
                <strong>Mission:</strong> {CENTRE_INFO.mission}
              </p>
            </div>
            <div className={`${t.cardClass} p-6`}>
              <h2 className={`${t.fontHeading} text-xl font-bold ${t.textPrimary}`}>Core Objectives</h2>
              <ul className={`mt-3 space-y-2 text-sm ${t.textMuted}`}>
                {CENTRE_INFO.objectives.map((obj) => (
                  <li key={obj}>• {obj}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className={`${t.cardClass} p-6`}>
              <h2 className={`${t.fontHeading} text-lg font-bold ${t.textPrimary}`}>Director’s Message</h2>
              <p className={`mt-3 text-sm italic ${t.textMuted} leading-relaxed`}>
                “{CENTRE_INFO.directorQuote}”
              </p>
              <div className={`mt-4 pt-4 border-t ${t.borderClass} text-xs`}>
                <div className={`font-bold ${t.textPrimary}`}>{CENTRE_INFO.directorName}</div>
                <div className={t.textMuted}>{CENTRE_INFO.directorTitle}</div>
              </div>
            </div>

            <div className={`${t.cardClass} p-6`}>
              <h2 className={`${t.fontHeading} text-lg font-bold ${t.textPrimary}`}>Governance Committees</h2>
              <div className="mt-3 space-y-4">
                {CENTRE_INFO.committees.map((c) => (
                  <div key={c.name}>
                    <div className={`text-xs font-bold uppercase ${t.accentText}`}>{c.name}</div>
                    <ul className={`mt-1 space-y-1 text-xs ${t.textMuted}`}>
                      {c.members.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ResearchAreasView({ themeId }: { themeId: ThemeId }) {
  const t = THEME_TOKENS[themeId];
  const basePath = `/${themeId}`;
  const [query, setQuery] = useState("");

  const filtered = RESEARCH_AREAS.filter(
    (a) =>
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.shortDescription.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className={`${t.pageBg} ${t.fontBody}`}>
      <InternalPageHeader
        themeId={themeId}
        title="Research Areas"
        subtitle="Eight core biophotonics divisions spanning optical coherence tomography, biosensors, spectroscopy, and AI imaging."
        breadcrumbs={[{ label: "Home", href: basePath }, { label: "Research Areas" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-md relative">
          <Search className={`h-4 w-4 absolute left-3 top-3 ${t.textMuted}`} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter research areas..."
            aria-label="Filter research areas"
            className={`w-full rounded-md border pl-9 pr-4 py-2 text-sm outline-none ${t.inputClass}`}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {filtered.map((area) => (
            <Link
              key={area.slug}
              href={`${basePath}/research/${area.slug}`}
              className={`${t.cardClass} overflow-hidden flex flex-col hover:opacity-95 transition`}
            >
              <img src={area.image} alt={area.imageAlt} className="h-40 w-full object-cover" />
              <div className="p-5 flex-1 flex flex-col">
                <span className={`font-mono text-[10px] font-semibold ${t.accentText}`}>
                  {area.metricsLabel}
                </span>
                <h2 className={`${t.fontHeading} mt-1 text-base font-bold ${t.textPrimary}`}>
                  {area.title}
                </h2>
                <p className={`mt-2 text-xs ${t.textMuted} flex-1`}>{area.shortDescription}</p>
                <div className={`mt-4 inline-flex items-center gap-1 text-xs font-semibold ${t.accentText}`}>
                  <span>Explore Division</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ResearchAreaDetailView({ themeId, slug }: { themeId: ThemeId; slug: string }) {
  const t = THEME_TOKENS[themeId];
  const basePath = `/${themeId}`;
  const area = RESEARCH_AREAS.find((a) => a.slug === slug) ?? RESEARCH_AREAS[0];
  const lead = TEAM_MEMBERS.find((m) => m.slug === area.leadResearcherSlug);
  const relatedProjects = RESEARCH_PROJECTS.filter((p) =>
    area.relatedProjectSlugs.includes(p.slug)
  );

  return (
    <div className={`${t.pageBg} ${t.fontBody}`}>
      <InternalPageHeader
        themeId={themeId}
        title={area.title}
        subtitle={area.shortDescription}
        breadcrumbs={[
          { label: "Home", href: basePath },
          { label: "Research Areas", href: `${basePath}/research` },
          { label: area.title },
        ]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-6">
          <img src={area.image} alt={area.imageAlt} className="w-full max-h-80 object-cover rounded-md border border-slate-700/20" />
          <div className={`${t.cardClass} p-6`}>
            <h2 className={`${t.fontHeading} text-xl font-bold ${t.textPrimary}`}>Scientific Overview</h2>
            <p className={`mt-3 text-sm ${t.textMuted} leading-relaxed`}>{area.fullDescription}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {area.keyFocus.map((k) => (
                <span key={k} className={`rounded px-3 py-1 text-xs font-medium ${t.pillClass}`}>
                  {k}
                </span>
              ))}
            </div>
          </div>

          {relatedProjects.length > 0 && (
            <div className={`${t.cardClass} p-6`}>
              <h3 className={`${t.fontHeading} text-lg font-bold ${t.textPrimary} mb-4`}>
                Associated Research Projects
              </h3>
              <div className="space-y-3">
                {relatedProjects.map((p) => (
                  <Link key={p.slug} href={`${basePath}/projects/${p.slug}`} className={`block border-b ${t.borderClass} pb-3 last:border-0`}>
                    <div className={`text-xs font-mono ${t.accentText}`}>{p.code} • {p.status}</div>
                    <div className={`text-sm font-bold ${t.textPrimary} mt-0.5`}>{p.title}</div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className={`${t.cardClass} p-6`}>
            <div className={`text-xs font-bold uppercase ${t.accentText}`}>Key Benchmark</div>
            <div className={`${t.fontHeading} mt-1 text-2xl font-bold ${t.textPrimary}`}>
              {area.metricsLabel}
            </div>
          </div>
          {lead && (
            <Link href={`${basePath}/team/${lead.slug}`} className={`${t.cardClass} block p-6`}>
              <div className={`text-xs font-bold uppercase ${t.accentText} mb-3`}>Division Lead</div>
              <div className="flex items-center gap-3">
                <img src={lead.image} alt={lead.imageAlt} className="h-12 w-12 rounded-full" />
                <div>
                  <div className={`text-sm font-bold ${t.textPrimary}`}>{lead.name}</div>
                  <div className={`text-xs ${t.textMuted}`}>{lead.role}</div>
                </div>
              </div>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

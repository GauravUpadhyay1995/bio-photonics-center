"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Calendar, MapPin } from "lucide-react";
import { THEME_TOKENS } from "@/config/theme-styles";
import { LABORATORIES, TEAM_MEMBERS, COLLABORATORS, EVENTS, NEWS_ITEMS } from "@/data";
import { InternalPageHeader } from "./InternalPageHeader";
import type { ThemeId } from "@/types";

export function LaboratoriesView({ themeId }: { themeId: ThemeId }) {
  const t = THEME_TOKENS[themeId];
  const basePath = `/${themeId}`;

  return (
    <div className={`${t.pageBg} ${t.fontBody}`}>
      <InternalPageHeader
        themeId={themeId}
        title="Laboratory Facilities"
        subtitle="Four specialized optical, laser, and microscopy cores supporting academic and translational research."
        breadcrumbs={[{ label: "Home", href: basePath }, { label: "Laboratories" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 md:grid-cols-2">
        {LABORATORIES.map((lab) => (
          <div key={lab.id} className={`${t.cardClass} overflow-hidden flex flex-col`}>
            <img src={lab.image} alt={lab.imageAlt} className="h-48 w-full object-cover" />
            <div className="p-6 flex-1 space-y-3">
              <span className={`inline-block rounded px-2.5 py-0.5 text-[11px] font-semibold ${t.pillClass}`}>
                {lab.bookingStatus}
              </span>
              <h2 className={`${t.fontHeading} text-xl font-bold ${t.textPrimary}`}>{lab.name}</h2>
              <p className={`text-xs ${t.textMuted}`}>{lab.description}</p>
              <div>
                <div className={`text-[11px] font-bold uppercase ${t.accentText} mb-1`}>Capabilities</div>
                <ul className={`text-xs ${t.textMuted} space-y-1`}>
                  {lab.capabilities.map((c) => <li key={c}>• {c}</li>)}
                </ul>
              </div>
              <div className={`pt-3 border-t ${t.borderClass} text-xs ${t.textMuted}`}>
                Lab In-Charge: <strong className={t.textPrimary}>{lab.inCharge}</strong>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TeamView({ themeId }: { themeId: ThemeId }) {
  const t = THEME_TOKENS[themeId];
  const basePath = `/${themeId}`;
  const [cat, setCat] = useState("All");

  const filtered = TEAM_MEMBERS.filter((m) => cat === "All" || m.category === cat);

  return (
    <div className={`${t.pageBg} ${t.fontBody}`}>
      <InternalPageHeader
        themeId={themeId}
        title="Our Team"
        subtitle="Illustrative faculty, scientists, postdoctoral fellows, doctoral scholars, and advisory board members."
        breadcrumbs={[{ label: "Home", href: basePath }, { label: "Our Team" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap gap-2">
          {["All", "Leadership", "Faculty", "Scientists", "Postdoctoral & PhD", "Advisory"].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded px-3.5 py-1.5 text-xs font-semibold ${cat === c ? t.pillActiveClass : t.pillClass}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((m) => (
            <Link key={m.slug} href={`${basePath}/team/${m.slug}`} className={`${t.cardClass} p-5 text-center hover:opacity-95 transition`}>
              <img src={m.image} alt={m.imageAlt} className="mx-auto h-20 w-20 rounded-full" />
              <div className={`mt-3 text-[10px] font-bold uppercase ${t.accentText}`}>{m.category}</div>
              <h2 className={`${t.fontHeading} mt-1 text-base font-bold ${t.textPrimary}`}>{m.name}</h2>
              <p className={`mt-1 text-xs ${t.textMuted}`}>{m.role}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ResearcherDetailView({ themeId, slug }: { themeId: ThemeId; slug: string }) {
  const t = THEME_TOKENS[themeId];
  const basePath = `/${themeId}`;
  const member = TEAM_MEMBERS.find((m) => m.slug === slug) ?? TEAM_MEMBERS[0];

  return (
    <div className={`${t.pageBg} ${t.fontBody}`}>
      <InternalPageHeader
        themeId={themeId}
        title={member.name}
        subtitle={member.role}
        breadcrumbs={[
          { label: "Home", href: basePath },
          { label: "Our Team", href: `${basePath}/team` },
          { label: member.name },
        ]}
      />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className={`${t.cardClass} p-8 flex flex-col sm:flex-row gap-8 items-start`}>
          <img src={member.image} alt={member.imageAlt} className="h-32 w-32 rounded-full shrink-0" />
          <div className="space-y-4">
            <div className={`text-xs font-semibold ${t.accentText}`}>{member.qualifications}</div>
            <p className={`text-sm ${t.textMuted} leading-relaxed`}>{member.biography}</p>
            <div>
              <div className={`text-xs font-bold uppercase ${t.textPrimary} mb-2`}>Research Interests</div>
              <div className="flex flex-wrap gap-2">
                {member.researchInterests.map((ri) => (
                  <span key={ri} className={`rounded px-3 py-1 text-xs ${t.pillClass}`}>{ri}</span>
                ))}
              </div>
            </div>
            <div className={`flex items-center gap-2 text-xs ${t.textMuted}`}>
              <Mail className="h-4 w-4" />
              <span>{member.email}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CollaborationsView({ themeId }: { themeId: ThemeId }) {
  const t = THEME_TOKENS[themeId];
  const basePath = `/${themeId}`;

  return (
    <div className={`${t.pageBg} ${t.fontBody}`}>
      <InternalPageHeader
        themeId={themeId}
        title="Collaborations & Funding Partners"
        subtitle="Illustrative academic institutions, hospitals, industry partners, and extramural funding agencies."
        breadcrumbs={[{ label: "Home", href: basePath }, { label: "Collaborations" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {COLLABORATORS.map((col) => (
          <div key={col.id} className={`${t.cardClass} p-6`}>
            <span className={`text-[10px] font-bold uppercase tracking-wider ${t.accentText}`}>{col.type}</span>
            <h2 className={`${t.fontHeading} mt-1 text-lg font-bold ${t.textPrimary}`}>{col.name}</h2>
            <p className={`mt-1 text-xs font-medium ${t.textMuted}`}>{col.location}</p>
            <p className={`mt-3 text-xs ${t.textMuted} leading-relaxed`}>{col.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EventsView({ themeId }: { themeId: ThemeId }) {
  const t = THEME_TOKENS[themeId];
  const basePath = `/${themeId}`;
  const [typeFilter, setTypeFilter] = useState("All");

  const filtered = EVENTS.filter((e) => typeFilter === "All" || e.type === typeFilter);

  return (
    <div className={`${t.pageBg} ${t.fontBody}`}>
      <InternalPageHeader
        themeId={themeId}
        title="Events & Symposia"
        subtitle="Conferences, workshops, seminars, and webinars (Asia/Kolkata IST)."
        breadcrumbs={[{ label: "Home", href: basePath }, { label: "Events" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap gap-2">
          {["All", "Symposium", "Workshop", "Seminar", "Webinar", "Conference"].map((tp) => (
            <button
              key={tp}
              type="button"
              onClick={() => setTypeFilter(tp)}
              className={`rounded px-3.5 py-1.5 text-xs font-semibold ${typeFilter === tp ? t.pillActiveClass : t.pillClass}`}
            >
              {tp}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((ev) => (
            <Link key={ev.slug} href={`${basePath}/events/${ev.slug}`} className={`${t.cardClass} p-6 block hover:opacity-95`}>
              <div className="flex justify-between items-center text-xs">
                <span className={`font-semibold ${t.accentText}`}>{ev.type} • {ev.date}</span>
                <span className={`rounded px-2 py-0.5 text-[10px] font-semibold ${t.pillClass}`}>{ev.registrationStatus}</span>
              </div>
              <h2 className={`${t.fontHeading} mt-2 text-lg font-bold ${t.textPrimary}`}>{ev.title}</h2>
              <p className={`mt-2 text-xs ${t.textMuted}`}>{ev.summary}</p>
              <div className={`mt-3 flex items-center gap-4 text-[11px] ${t.textMuted}`}>
                <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {ev.time}</span>
                <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {ev.venue}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function EventDetailView({ themeId, slug }: { themeId: ThemeId; slug: string }) {
  const t = THEME_TOKENS[themeId];
  const basePath = `/${themeId}`;
  const ev = EVENTS.find((e) => e.slug === slug) ?? EVENTS[0];

  return (
    <div className={`${t.pageBg} ${t.fontBody}`}>
      <InternalPageHeader
        themeId={themeId}
        title={ev.title}
        subtitle={`${ev.type} • ${ev.date} (${ev.time})`}
        breadcrumbs={[
          { label: "Home", href: basePath },
          { label: "Events", href: `${basePath}/events` },
          { label: ev.type },
        ]}
      />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
        <div className={`${t.cardClass} p-6 space-y-4`}>
          <p className={`text-sm ${t.textMuted}`}>{ev.summary}</p>
          <div>
            <h2 className={`${t.fontHeading} text-lg font-bold ${t.textPrimary} mb-2`}>Agenda</h2>
            <ul className={`space-y-1.5 text-sm ${t.textMuted}`}>
              {ev.agenda.map((a) => <li key={a}>• {a}</li>)}
            </ul>
          </div>
          <div>
            <h3 className={`text-xs font-bold uppercase ${t.accentText} mb-1`}>Speakers</h3>
            <p className={`text-sm ${t.textPrimary}`}>{ev.speakers.join(" • ")}</p>
          </div>
          <div className={`text-xs ${t.textMuted}`}>Venue: {ev.venue} • Status: {ev.registrationStatus}</div>
        </div>
      </div>
    </div>
  );
}

export function NewsView({ themeId }: { themeId: ThemeId }) {
  const t = THEME_TOKENS[themeId];
  const basePath = `/${themeId}`;

  return (
    <div className={`${t.pageBg} ${t.fontBody}`}>
      <InternalPageHeader
        themeId={themeId}
        title="News & Announcements"
        subtitle="Research highlights, institutional notices, fellowships, and collaborations."
        breadcrumbs={[{ label: "Home", href: basePath }, { label: "News" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {NEWS_ITEMS.map((item) => (
          <Link key={item.slug} href={`${basePath}/news/${item.slug}`} className={`${t.cardClass} p-6 block hover:opacity-95`}>
            <div className="flex justify-between text-xs">
              <span className={`font-semibold ${t.accentText}`}>{item.category}</span>
              <span className={t.textMuted}>{item.date}</span>
            </div>
            <h2 className={`${t.fontHeading} mt-2 text-lg font-bold ${t.textPrimary}`}>{item.title}</h2>
            <p className={`mt-2 text-xs ${t.textMuted}`}>{item.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function NewsDetailView({ themeId, slug }: { themeId: ThemeId; slug: string }) {
  const t = THEME_TOKENS[themeId];
  const basePath = `/${themeId}`;
  const item = NEWS_ITEMS.find((n) => n.slug === slug) ?? NEWS_ITEMS[0];

  return (
    <div className={`${t.pageBg} ${t.fontBody}`}>
      <InternalPageHeader
        themeId={themeId}
        title={item.title}
        subtitle={`${item.category} • ${item.date}`}
        breadcrumbs={[
          { label: "Home", href: basePath },
          { label: "News", href: `${basePath}/news` },
          { label: item.category },
        ]}
      />
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className={`${t.cardClass} p-8 space-y-4`}>
          <img src={item.image} alt={item.imageAlt} className="w-full max-h-72 object-cover rounded" />
          {item.content.map((para) => (
            <p key={para} className={`text-sm leading-relaxed ${t.textMuted}`}>{para}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, Download, X, Info } from "lucide-react";
import { THEME_TOKENS } from "@/config/theme-styles";
import { GALLERY_ITEMS, CAREERS, DOCUMENTS, CENTRE_INFO } from "@/data";
import { InternalPageHeader } from "./InternalPageHeader";
import type { ThemeId } from "@/types";

export function GalleryView({ themeId }: { themeId: ThemeId }) {
  const t = THEME_TOKENS[themeId];
  const basePath = `/${themeId}`;
  const [cat, setCat] = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = GALLERY_ITEMS.filter((g) => cat === "All" || g.category === cat);

  return (
    <div className={`${t.pageBg} ${t.fontBody}`}>
      <InternalPageHeader
        themeId={themeId}
        title="Optical & Laboratory Gallery"
        subtitle="Twenty illustrative scientific visuals across interferometry, microscopy, biosensors, and facilities."
        breadcrumbs={[{ label: "Home", href: basePath }, { label: "Gallery" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap gap-2">
          {["All", "Optics & Lasers", "Microscopy", "Biosensors", "Facilities", "Events"].map((c) => (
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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className={`${t.cardClass} overflow-hidden text-left group hover:opacity-95`}
            >
              <img src={item.image} alt={item.imageAlt} className="h-40 w-full object-cover" />
              <div className="p-3">
                <div className={`text-[10px] font-semibold uppercase ${t.accentText}`}>{item.category}</div>
                <div className={`text-xs font-bold ${t.textPrimary} mt-0.5 line-clamp-1`}>{item.title}</div>
              </div>
            </button>
          ))}
        </div>

        {lightboxIdx !== null && filtered[lightboxIdx] && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image lightbox"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          >
            <div className="relative max-w-3xl w-full rounded-lg bg-neutral-950 border border-neutral-800 p-4 text-white">
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="absolute right-3 top-3 rounded-full bg-neutral-800 p-1.5 hover:bg-neutral-700"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={filtered[lightboxIdx].image}
                alt={filtered[lightboxIdx].imageAlt}
                className="w-full max-h-[65vh] object-contain rounded"
              />
              <div className="mt-3 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-bold">{filtered[lightboxIdx].title}</div>
                  <div className="text-xs text-neutral-400">{filtered[lightboxIdx].caption}</div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length)}
                    aria-label="Previous image"
                    className="rounded border border-neutral-700 p-2 hover:bg-neutral-800"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((lightboxIdx + 1) % filtered.length)}
                    aria-label="Next image"
                    className="rounded border border-neutral-700 p-2 hover:bg-neutral-800"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function CareersView({ themeId }: { themeId: ThemeId }) {
  const t = THEME_TOKENS[themeId];
  const basePath = `/${themeId}`;
  const [openId, setOpenId] = useState<string | null>(CAREERS[0]?.id ?? null);

  return (
    <div className={`${t.pageBg} ${t.fontBody}`}>
      <InternalPageHeader
        themeId={themeId}
        title="Careers & Opportunities"
        subtitle="Faculty positions, postdoctoral fellowships, Ph.D. openings, and technical roles (illustrative)."
        breadcrumbs={[{ label: "Home", href: basePath }, { label: "Careers" }]}
      />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-4">
        {CAREERS.map((job) => {
          const isOpen = openId === job.id;
          return (
            <div key={job.id} className={`${t.cardClass} overflow-hidden`}>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : job.id)}
                className="w-full p-5 text-left flex items-center justify-between gap-4"
              >
                <div>
                  <div className={`text-[11px] font-semibold uppercase ${t.accentText}`}>
                    {job.category} • Deadline: {job.deadline}
                  </div>
                  <h2 className={`${t.fontHeading} mt-1 text-base font-bold ${t.textPrimary}`}>{job.title}</h2>
                </div>
                <ChevronDown className={`h-4 w-4 shrink-0 transition ${isOpen ? "rotate-180" : ""}`} />
              </button>
              {isOpen && (
                <div className={`px-5 pb-5 pt-2 border-t ${t.borderClass} text-xs space-y-2 ${t.textMuted}`}>
                  <p><strong>Location:</strong> {job.location}</p>
                  <p><strong>Eligibility:</strong> {job.eligibility}</p>
                  <p>{job.summary}</p>
                  <p className="italic pt-1">Note: Illustrative recruitment listing for theme demonstration.</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function DocumentsView({ themeId }: { themeId: ThemeId }) {
  const t = THEME_TOKENS[themeId];
  const basePath = `/${themeId}`;
  const [cat, setCat] = useState("All");

  const filtered = DOCUMENTS.filter((d) => cat === "All" || d.category === cat);

  return (
    <div className={`${t.pageBg} ${t.fontBody}`}>
      <InternalPageHeader
        themeId={themeId}
        title="Documents & Downloads"
        subtitle="Annual reports, laser safety policies, facility guidelines, and application forms (illustrative)."
        breadcrumbs={[{ label: "Home", href: basePath }, { label: "Documents" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap gap-2">
          {["All", "Annual Report", "Policy", "Guidelines", "Brochure", "Application Form"].map((c) => (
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
        <div className="space-y-3">
          {filtered.map((doc) => (
            <div key={doc.id} className={`${t.cardClass} p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
              <div>
                <div className="flex items-center gap-2">
                  <span className={`text-[11px] font-semibold ${t.accentText}`}>{doc.category} • {doc.date}</span>
                  {doc.isNew && (
                    <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${t.pillActiveClass}`}>NEW</span>
                  )}
                </div>
                <h2 className={`${t.fontHeading} mt-1 text-base font-bold ${t.textPrimary}`}>{doc.title}</h2>
                <p className={`mt-1 text-xs ${t.textMuted}`}>{doc.description}</p>
              </div>
              <span className={`inline-flex items-center gap-1.5 rounded px-3 py-2 text-xs font-semibold shrink-0 ${t.pillClass}`}>
                <Download className="h-3.5 w-3.5" />
                <span>{doc.fileSize}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ContactView({ themeId }: { themeId: ThemeId }) {
  const t = THEME_TOKENS[themeId];
  const basePath = `/${themeId}`;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [enquiryType, setEnquiryType] = useState("Research Collaboration");
  const [message, setMessage] = useState("");
  const [validationMsg, setValidationMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@") || message.trim().length < 10) {
      setValidationMsg("Please enter a valid name, email address, and message (at least 10 characters).");
      return;
    }
    setValidationMsg(
      "Client-side validation passed. Note: This is a static frontend theme demonstration — no data was transmitted to any server."
    );
  };

  return (
    <div className={`${t.pageBg} ${t.fontBody}`}>
      <InternalPageHeader
        themeId={themeId}
        title="Contact & Enquiries"
        subtitle="Connect with the Biophotonics Centre for collaborations, facility access, or academic enquiries."
        breadcrumbs={[{ label: "Home", href: basePath }, { label: "Contact" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-4">
          <div className={`${t.cardClass} p-6 space-y-3 text-xs`}>
            <h2 className={`${t.fontHeading} text-lg font-bold ${t.textPrimary}`}>Centre Address</h2>
            <p className={t.textMuted}>{CENTRE_INFO.location}</p>
            <p className={t.textMuted}><strong>Email:</strong> {CENTRE_INFO.email}</p>
            <p className={t.textMuted}><strong>Phone:</strong> {CENTRE_INFO.phone}</p>
          </div>
          <div className={`${t.cardClass} p-5 flex items-start gap-2.5 text-xs ${t.textMuted}`}>
            <Info className={`h-4 w-4 shrink-0 mt-0.5 ${t.accentText}`} />
            <span>
              <strong>Demonstration Notice:</strong> This form demonstrates client-side validation only and does not submit information to a backend server.
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className={`lg:col-span-7 ${t.cardClass} p-6 space-y-4`}>
          <h2 className={`${t.fontHeading} text-lg font-bold ${t.textPrimary}`}>Enquiry Form (Demo)</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="demo-name" className={`block text-xs font-semibold mb-1 ${t.textPrimary}`}>Full Name</label>
              <input
                id="demo-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full rounded border px-3 py-2 text-sm outline-none ${t.inputClass}`}
                placeholder="Dr. Jane Doe"
              />
            </div>
            <div>
              <label htmlFor="demo-email" className={`block text-xs font-semibold mb-1 ${t.textPrimary}`}>Email Address</label>
              <input
                id="demo-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full rounded border px-3 py-2 text-sm outline-none ${t.inputClass}`}
                placeholder="researcher@example.edu"
              />
            </div>
          </div>
          <div>
            <label htmlFor="demo-type" className={`block text-xs font-semibold mb-1 ${t.textPrimary}`}>Enquiry Category</label>
            <select
              id="demo-type"
              value={enquiryType}
              onChange={(e) => setEnquiryType(e.target.value)}
              className={`w-full rounded border px-3 py-2 text-sm outline-none ${t.inputClass}`}
            >
              <option>Research Collaboration</option>
              <option>Industry / Technology Transfer</option>
              <option>Core Laboratory Access</option>
              <option>General Academic Enquiry</option>
            </select>
          </div>
          <div>
            <label htmlFor="demo-msg" className={`block text-xs font-semibold mb-1 ${t.textPrimary}`}>Message</label>
            <textarea
              id="demo-msg"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={`w-full rounded border px-3 py-2 text-sm outline-none ${t.inputClass}`}
              placeholder="Describe your research or facility enquiry..."
            />
          </div>
          {validationMsg && (
            <div role="status" className={`rounded border p-3 text-xs ${t.borderClass} ${t.altSurfaceBg} ${t.textPrimary}`}>
              {validationMsg}
            </div>
          )}
          <button
            type="submit"
            className={`rounded px-5 py-2.5 text-xs font-semibold transition ${t.buttonPrimaryClass}`}
          >
            Validate Demo Form
          </button>
        </form>
      </div>
    </div>
  );
}

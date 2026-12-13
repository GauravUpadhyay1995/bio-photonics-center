"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Activity, ArrowRight, HeartPulse, Microscope, Stethoscope } from "lucide-react";
import {
  CENTRE_INFO,
  RESEARCH_AREAS,
  TECHNOLOGIES,
  LABORATORIES,
} from "@/data";

const TISSUE_LAYERS = [
  {
    name: "1. Epithelial & Retinal Surface (0 – 120 µm)",
    wl: "488 nm",
    beamY: 56,
    color: "#0D9488",
    modality: "Confocal & STED Nanoscopy",
    desc: "High-NA objectives paired with 488 nm / 640 nm excitation resolve cellular membranes, mitochondria, and synaptic architecture.",
  },
  {
    name: "2. Dermis & Cortical Tissue (120 µm – 1.2 mm)",
    wl: "785 – 920 nm",
    beamY: 100,
    color: "#0284C7",
    modality: "Two-Photon FLIM & CARS Raman",
    desc: "Near-infrared I pulses bypass surface scattering for label-free tumor margin assessment and metabolic NADH/FAD mapping.",
  },
  {
    name: "3. Deep Microvasculature (1.2 – 4.2 mm)",
    wl: "1064 nm NIR-II",
    beamY: 148,
    color: "#E11D48",
    modality: "Photoacoustic Tomography & OCT",
    desc: "Pulsed NIR-II excitation paired with ultrasonic ring arrays resolves deep hemoglobin oxygen saturation without contrast dyes.",
  },
];

export function Theme3Home() {
  const basePath = "/theme-3";
  const [layerIdx, setLayerIdx] = useState(0);
  const current = TISSUE_LAYERS[layerIdx];

  return (
    <div className="bg-[#F0FDFA] text-[#042F2E]">
      {/* Centered Clinical Translation Hero */}
      <section className="relative bg-[#064E3B] text-white py-16 lg:py-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 50% 100%, #14B8A6, transparent 65%)",
          }}
        />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center relative space-y-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 rounded-full bg-teal-500/20 border border-teal-400/30 px-4 py-1.5 text-xs font-medium text-teal-200"
          >
            <HeartPulse className="h-3.5 w-3.5" />
            <span>Translational Biomedical Optics &amp; Clinical Diagnostics</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="font-[var(--font-manrope)] text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-[1.08]"
          >
            Non-Invasive Light for{" "}
            <span className="text-[#5EEAD4]">Clinical Medicine.</span>
          </motion.h1>

          <p className="mx-auto max-w-2xl text-base text-teal-100/85 leading-relaxed">
            {CENTRE_INFO.tagline}. Bridging laboratory spectroscopy and point-of-care diagnostics across ophthalmology, oncology, and critical care.
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href={`${basePath}/technologies`}
              className="rounded-full bg-[#5EEAD4] px-6 py-3 text-sm font-bold text-[#042F2E] hover:bg-teal-200 transition inline-flex items-center gap-2"
            >
              <span>Clinical Prototypes (TRL 4–7)</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={`${basePath}/collaborations`}
              className="rounded-full border border-teal-300/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
            >
              Hospital Partnerships
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Tissue Penetration Laser Explorer */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 -mt-10 relative z-10">
        <div className="rounded-3xl bg-white border border-teal-200 shadow-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
              Interactive Optical Penetration Map
            </div>
            <h2 className="font-[var(--font-manrope)] text-2xl font-bold text-[#042F2E]">
              Wavelength vs. Tissue Depth
            </h2>
            <p className="text-sm text-teal-800/80">
              Select a biological tissue layer to inspect how wavelength governs photon penetration and diagnostic modality.
            </p>
            <div className="space-y-2">
              {TISSUE_LAYERS.map((l, idx) => (
                <button
                  key={l.name}
                  onClick={() => setLayerIdx(idx)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition cursor-pointer ${
                    layerIdx === idx
                      ? "border-[#0D9488] bg-teal-50 text-[#042F2E]"
                      : "border-teal-100 bg-white text-teal-900/75 hover:border-teal-300"
                  }`}
                >
                  <div className="font-bold text-sm">{l.name}</div>
                  <div className="text-xs font-mono text-[#0D9488] mt-0.5">
                    {l.wl} • {l.modality}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-2xl border border-teal-100 bg-[#042F2E] p-5 text-white space-y-4">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-teal-300">TISSUE CROSS-SECTION // {current.wl}</span>
                <span className="px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-200">
                  {current.modality}
                </span>
              </div>

              <svg viewBox="0 0 420 175" className="w-full h-auto rounded-xl bg-[#021c1b] border border-teal-900">
                <rect x="0" y="38" width="420" height="36" fill="rgba(20,184,166,0.14)" />
                <rect x="0" y="74" width="420" height="48" fill="rgba(2,132,199,0.12)" />
                <rect x="0" y="122" width="420" height="53" fill="rgba(225,29,72,0.12)" />
                <text x="12" y="60" fill="#99f6e4" fontSize="11" fontFamily="monospace">
                  EPIDERMIS (0–120 µm)
                </text>
                <text x="12" y="102" fill="#7dd3fc" fontSize="11" fontFamily="monospace">
                  DERMIS / CORTEX (1.2 mm)
                </text>
                <text x="12" y="152" fill="#fda4af" fontSize="11" fontFamily="monospace">
                  DEEP VASCULATURE (4.2 mm)
                </text>

                <rect x="275" y="4" width="50" height="16" rx="4" fill={current.color} />
                <motion.line
                  x1="300"
                  y1="20"
                  x2="300"
                  animate={{ y2: current.beamY }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  stroke={current.color}
                  strokeWidth="3.5"
                />
                <motion.circle
                  cx="300"
                  animate={{ cy: current.beamY }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  r="10"
                  fill="rgba(255,255,255,0.2)"
                  stroke={current.color}
                  strokeWidth="2"
                />
              </svg>

              <p className="text-xs sm:text-sm text-teal-100/90 leading-relaxed">{current.desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Translation Technologies */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
              Clinical Translation
            </span>
            <h2 className="font-[var(--font-manrope)] text-3xl font-bold text-[#042F2E] mt-1">
              Diagnostic &amp; Therapeutic Platforms
            </h2>
          </div>
          <Link href={`${basePath}/technologies`} className="text-sm font-semibold text-[#0D9488] hover:underline">
            All {TECHNOLOGIES.length} Technologies →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TECHNOLOGIES.slice(0, 6).map((tech, idx) => (
            <motion.div
              key={tech.slug}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl bg-white border border-teal-200/80 p-6 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#0D9488]">
                  <span>TRL {tech.trl}</span>
                  <span>{tech.commercializationStatus}</span>
                </div>
                <h3 className="mt-2 font-[var(--font-manrope)] text-lg font-bold text-[#042F2E]">
                  {tech.title}
                </h3>
                <p className="mt-2 text-xs text-teal-800/80 leading-relaxed">
                  {tech.proposedSolution}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-teal-100 flex flex-wrap gap-1.5">
                {tech.applications.slice(0, 2).map((app) => (
                  <span key={app} className="text-[11px] px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0D9488] font-medium">
                    {app}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Research & Core Facilities Strip */}
      <section className="bg-white border-t border-teal-200 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[#F0FDFA] border border-teal-200 space-y-2">
            <Microscope className="h-6 w-6 text-[#0D9488]" />
            <h3 className="font-bold text-lg">{RESEARCH_AREAS.length} Research Divisions</h3>
            <p className="text-xs text-teal-800/80">From OCT &amp; Raman to Quantum Biophotonics.</p>
            <Link href={`${basePath}/research`} className="inline-block text-xs font-bold text-[#0D9488] pt-1">
              Explore Divisions →
            </Link>
          </div>
          <div className="p-6 rounded-2xl bg-[#F0FDFA] border border-teal-200 space-y-2">
            <Stethoscope className="h-6 w-6 text-[#0D9488]" />
            <h3 className="font-bold text-lg">{LABORATORIES.length} Core Laboratories</h3>
            <p className="text-xs text-teal-800/80">Shared optical benches &amp; cleanroom suites.</p>
            <Link href={`${basePath}/laboratories`} className="inline-block text-xs font-bold text-[#0D9488] pt-1">
              View Facilities →
            </Link>
          </div>
          <div className="p-6 rounded-2xl bg-[#F0FDFA] border border-teal-200 space-y-2">
            <Activity className="h-6 w-6 text-[#0D9488]" />
            <h3 className="font-bold text-lg">Hospital Collaborations</h3>
            <p className="text-xs text-teal-800/80">Validating TRL 6–7 clinical prototypes.</p>
            <Link href={`${basePath}/collaborations`} className="inline-block text-xs font-bold text-[#0D9488] pt-1">
              Partner With Us →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

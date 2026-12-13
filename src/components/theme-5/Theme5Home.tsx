"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Layers, Sparkles, Zap } from "lucide-react";
import { CENTRE_INFO, RESEARCH_AREAS, TECHNOLOGIES, PATENTS } from "@/data";

export function Theme5Home() {
  const basePath = "/theme-5";
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [wavelength, setWavelength] = useState(532);
  const wlRef = useRef(532);
  const [selectedTech, setSelectedTech] = useState(0);

  useEffect(() => {
    wlRef.current = wavelength;
  }, [wavelength]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let visible = true;
    let phase = 0;
    let raf = 0;
    const obs = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    obs.observe(canvas);

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = r.width * dpr;
      canvas.height = r.height * dpr;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      if (visible) {
        const w = canvas.width;
        const h = canvas.height;
        const wl = wlRef.current;
        ctx.clearRect(0, 0, w, h);

        ctx.beginPath();
        ctx.moveTo(0, h / 2);
        ctx.lineTo(w, h / 2);
        ctx.strokeStyle = "rgba(167,139,250,0.22)";
        ctx.stroke();

        const col =
          wl < 460 ? "#8b5cf6" : wl < 540 ? "#06b6d4" : wl < 680 ? "#10b981" : "#f43f5e";
        const freq = (1200 / wl) * 0.025;
        const amp = h * 0.3;

        [1, 0.45].forEach((m, idx) => {
          ctx.beginPath();
          for (let x = 0; x < w; x += 4) {
            const env = Math.sin((x / w) * Math.PI);
            const y = h / 2 + Math.sin(x * freq - phase * (idx === 0 ? 1 : 0.7)) * amp * m * env;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = col;
          ctx.globalAlpha = idx === 0 ? 0.95 : 0.35;
          ctx.lineWidth = idx === 0 ? 3 : 1.5;
          ctx.stroke();
        });
        ctx.globalAlpha = 1;
        phase += 0.08;
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  const activeTech = TECHNOLOGIES[selectedTech] || TECHNOLOGIES[0];

  return (
    <div className="bg-[#F5F3FF] text-[#1E1B4B]">
      {/* Indigo Spectrum Hero + Live Photon Oscilloscope */}
      <section className="relative bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#4C1D95] text-white py-16 lg:py-22 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-violet-500/20 border border-violet-300/30 px-3.5 py-1 text-xs font-medium text-violet-200">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Optical Innovation &amp; Tech Transfer Hub</span>
            </div>
            <h1 className="font-[var(--font-jakarta)] text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.06]">
              From Spectral Physics to{" "}
              <span className="text-[#C4B5FD]">Clinical Prototypes.</span>
            </h1>
            <p className="text-sm sm:text-base text-violet-100/85 leading-relaxed">
              {CENTRE_INFO.mission}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={`${basePath}/technologies`}
                className="rounded-xl bg-[#7C3AED] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6D28D9] transition inline-flex items-center gap-2"
              >
                <span>Licensing &amp; TRL Pipeline</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`${basePath}/patents`}
                className="rounded-xl border border-violet-300/40 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
              >
                Patents ({PATENTS.length})
              </Link>
            </div>
          </motion.div>

          {/* Live Oscilloscope Simulator */}
          <div className="lg:col-span-6 rounded-2xl border border-violet-400/30 bg-[#0F0C29]/90 p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between font-mono text-xs text-violet-200">
              <span>SPECTRAL OSCILLOSCOPE // E-FIELD</span>
              <span className="text-[#C4B5FD] font-bold">{wavelength} nm</span>
            </div>
            <canvas ref={canvasRef} className="w-full h-52 rounded-xl bg-[#07051A] border border-violet-900 block" />
            <div className="space-y-2">
              <input
                type="range"
                min={405}
                max={1064}
                value={wavelength}
                onChange={(e) => setWavelength(Number(e.target.value))}
                className="w-full accent-[#A78BFA] cursor-pointer"
              />
              <div className="h-2 rounded-full bg-gradient-to-r from-violet-500 via-emerald-400 to-rose-500" />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive TRL 1–9 Commercialization Selector */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#7C3AED]">
            Commercialization Pipeline
          </span>
          <h2 className="font-[var(--font-jakarta)] text-3xl font-bold mt-1">
            Interactive Technology Readiness (TRL) Inspector
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-2.5">
            {TECHNOLOGIES.map((tech, idx) => (
              <button
                key={tech.slug}
                onClick={() => setSelectedTech(idx)}
                className={`w-full text-left p-4 rounded-2xl border transition cursor-pointer ${
                  selectedTech === idx
                    ? "bg-white border-[#7C3AED] shadow-md"
                    : "bg-white/60 border-violet-200 hover:border-[#7C3AED]/50"
                }`}
              >
                <div className="flex justify-between text-xs font-mono text-[#7C3AED]">
                  <span>TRL {tech.trl}/9</span>
                  <span>{tech.commercializationStatus}</span>
                </div>
                <div className="font-bold text-sm mt-1 text-[#1E1B4B]">{tech.title}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white border border-violet-200 p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 text-[#7C3AED] text-xs font-mono font-bold">
                <Zap className="h-3.5 w-3.5" />
                <span>TRL {activeTech.trl} • {activeTech.commercializationStatus}</span>
              </div>
              <h3 className="font-[var(--font-jakarta)] text-2xl font-bold">{activeTech.title}</h3>
              <div className="space-y-2 text-sm text-slate-600">
                <p><strong className="text-[#1E1B4B]">Challenge:</strong> {activeTech.problemStatement}</p>
                <p><strong className="text-[#1E1B4B]">Optical Solution:</strong> {activeTech.proposedSolution}</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span>Readiness Level</span>
                <span className="text-[#7C3AED] font-bold">{Math.round((activeTech.trl / 9) * 100)}%</span>
              </div>
              <div className="h-2.5 rounded-full bg-violet-100 overflow-hidden">
                <motion.div
                  className="h-full bg-[#7C3AED]"
                  animate={{ width: `${(activeTech.trl / 9) * 100}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Divisions Grid */}
      <section className="bg-white border-t border-violet-200 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#7C3AED] mb-6">
            <Layers className="h-4 w-4" />
            <span>Core Research ({RESEARCH_AREAS.length})</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {RESEARCH_AREAS.slice(0, 4).map((area) => (
              <Link
                key={area.slug}
                href={`${basePath}/research/${area.slug}`}
                className="p-5 rounded-2xl border border-violet-200 bg-[#F5F3FF]/60 hover:border-[#7C3AED] transition"
              >
                <div className="text-xs font-mono text-[#7C3AED]">{area.metricsLabel}</div>
                <div className="font-bold text-sm mt-1">{area.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Cpu, Eye } from "lucide-react";
import { CENTRE_INFO, RESEARCH_AREAS, LABORATORIES, TECHNOLOGIES } from "@/data";

export function Theme7Home() {
  const basePath = "/theme-7";
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [microMode, setMicroMode] = useState<"widefield" | "confocal" | "minflux">("minflux");
  const [zOffset, setZOffset] = useState(0);
  const modeRef = useRef(microMode);

  useEffect(() => {
    modeRef.current = microMode;
  }, [microMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let visible = true;
    let t = 0;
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

    const vesicles = Array.from({ length: 26 }, (_, i) => ({
      a: (i / 26) * Math.PI * 2,
      rad: 36 + (i % 5) * 22,
      sp: (i % 2 === 0 ? 1 : -1) * (0.004 + (i % 3) * 0.002),
      col: i % 3 === 0 ? "#3B82F6" : i % 3 === 1 ? "#22D3EE" : "#A855F7",
      sz: 2.2 + (i % 3),
    }));

    const draw = () => {
      if (visible) {
        const w = canvas.width;
        const h = canvas.height;
        const cx = w / 2;
        const cy = h / 2;
        const sc = Math.min(w, h) / 260;
        const m = modeRef.current;
        ctx.clearRect(0, 0, w, h);

        for (let f = 0; f < 5; f++) {
          ctx.beginPath();
          ctx.ellipse(cx, cy, 110 * sc, 32 * sc, (f / 5) * Math.PI + t * 0.08, 0, Math.PI * 2);
          ctx.strokeStyle = f % 2 === 0 ? "rgba(59,130,246,0.36)" : "rgba(168,85,247,0.3)";
          ctx.lineWidth = (m === "minflux" ? 1.8 : 4.2) * sc;
          ctx.stroke();
        }

        vesicles.forEach((v) => {
          v.a += v.sp;
          const x = cx + Math.cos(v.a) * v.rad * sc;
          const y = cy + Math.sin(v.a * 1.2) * (v.rad * 0.58) * sc;
          ctx.beginPath();
          ctx.arc(x, y, v.sz * sc * (m === "widefield" ? 2.0 : 1), 0, Math.PI * 2);
          ctx.fillStyle = v.col;
          ctx.fill();
        });
        t += 0.015;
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

  const blurPx = (microMode === "widefield" ? 8 : microMode === "confocal" ? 3 : 0) + Math.abs(zOffset) * 0.14;

  return (
    <div className="bg-[#06080C] text-slate-100">
      {/* Quantum / Virtual Super-Resolution Microscope Hero */}
      <section className="relative border-b border-slate-800 py-14 lg:py-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(59,130,246,0.14),_transparent_65%)]"
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-xs text-blue-400">
              <Eye className="h-3.5 w-3.5" />
              <span>VIRTUAL QUANTUM &amp; MINFLUX LAB</span>
            </div>
            <h1 className="font-[var(--font-space-grotesk)] text-4xl sm:text-5xl font-bold tracking-tight leading-[1.06]">
              Engineering the <span className="text-[#3B82F6]">Sub-Diffraction</span> Frontier.
            </h1>
            <p className="text-sm text-slate-400 leading-relaxed">{CENTRE_INFO.vision}</p>

            <div className="grid grid-cols-3 gap-2">
              {(["widefield", "confocal", "minflux"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMicroMode(m)}
                  className={`py-2 px-2 rounded-lg border font-mono text-xs uppercase cursor-pointer transition ${
                    microMode === m
                      ? "border-[#3B82F6] bg-blue-500/15 text-blue-300 font-bold"
                      : "border-slate-800 bg-[#0D1117] text-slate-400"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            <div className="p-3.5 rounded-xl border border-slate-800 bg-[#0D1117] space-y-2">
              <div className="flex justify-between font-mono text-xs text-slate-400">
                <span>Z-AXIS FOCUS PLANE</span>
                <span className="text-blue-400">{(zOffset * 0.05).toFixed(2)} µm</span>
              </div>
              <input
                type="range"
                min={-40}
                max={40}
                value={zOffset}
                onChange={(e) => setZOffset(Number(e.target.value))}
                className="w-full accent-[#3B82F6] cursor-pointer"
              />
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#0D1117] p-4 shadow-2xl space-y-3">
            <div className="flex justify-between font-mono text-xs text-slate-400">
              <span>FLUORESCENCE VIEWPORT // {microMode.toUpperCase()}</span>
              <span className="text-blue-400">
                {microMode === "widefield" ? "280 nm" : microMode === "confocal" ? "140 nm" : "12.0 nm FWHM"}
              </span>
            </div>
            <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#020408]">
              <canvas
                ref={canvasRef}
                style={{ filter: blurPx > 0 ? `blur(${blurPx.toFixed(1)}px)` : "none" }}
                className="w-full h-64 sm:h-72 block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quantum & Next-Frontier Divisions */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="font-mono text-xs text-blue-400">// INSTRUMENTED RESEARCH</span>
            <h2 className="font-[var(--font-space-grotesk)] text-3xl font-bold mt-1">
              Frontier Programs ({RESEARCH_AREAS.length})
            </h2>
          </div>
          <Link href={`${basePath}/research`} className="font-mono text-xs text-blue-400 hover:underline">
            All Programs →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {RESEARCH_AREAS.slice(0, 6).map((area, idx) => (
            <motion.div
              key={area.slug}
              whileHover={{ y: -4 }}
              className="rounded-xl border border-slate-800 bg-[#0D1117] p-6 flex flex-col justify-between hover:border-blue-500/60 transition"
            >
              <div>
                <div className="flex justify-between font-mono text-xs text-blue-400">
                  <span>Q-0{idx + 1}</span>
                  <span>{area.metricsLabel}</span>
                </div>
                <h3 className="mt-2 font-bold text-lg text-white">{area.title}</h3>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">{area.shortDescription}</p>
              </div>
              <Link
                href={`${basePath}/research/${area.slug}`}
                className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-blue-400"
              >
                <span>Open Module</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Hardware & Tech Transfer Footer Grid */}
      <section className="border-t border-slate-800 bg-[#0A0D14] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-slate-800 bg-[#0D1117] p-6 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs text-blue-400">
              <Cpu className="h-4 w-4" />
              <span>CORE LABS ({LABORATORIES.length})</span>
            </div>
            {LABORATORIES.slice(0, 3).map((l) => (
              <div key={l.id} className="text-sm text-slate-300 border-b border-slate-800/70 pb-2">
                {l.name}
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#0D1117] p-6 space-y-3">
            <div className="font-mono text-xs text-blue-400">TRANSLATIONAL TECH ({TECHNOLOGIES.length})</div>
            {TECHNOLOGIES.slice(0, 3).map((t) => (
              <div key={t.slug} className="text-sm text-slate-300 border-b border-slate-800/70 pb-2 flex justify-between">
                <span>{t.title}</span>
                <span className="font-mono text-xs text-blue-400">TRL {t.trl}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

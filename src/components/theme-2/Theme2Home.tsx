"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import {
  CENTRE_INFO,
  RESEARCH_AREAS,
  LABORATORIES,
  PUBLICATIONS,
} from "@/data";

type PhotonMode = "fluorescence" | "scattering" | "raman" | "absorption";

const MODE_CONFIG: Record<
  PhotonMode,
  { label: string; sub: string; readout: string; inCol: string; outCol: string }
> = {
  fluorescence: {
    label: "Fluorescence",
    sub: "488nm → 520nm Shift",
    readout: "EMISSION: 520 nm (STOKES SHIFT)",
    inCol: "#22d3ee",
    outCol: "#10b981",
  },
  scattering: {
    label: "Mie Scattering",
    sub: "Directional Refraction",
    readout: "SCATTERING: MIE CONE",
    inCol: "#38bdf8",
    outCol: "#818cf8",
  },
  raman: {
    label: "Raman Shift",
    sub: "785nm Vibrational",
    readout: "RAMAN: INELASTIC SHIFT",
    inCol: "#f59e0b",
    outCol: "#a855f7",
  },
  absorption: {
    label: "Photodynamic",
    sub: "633nm Energy Transfer",
    readout: "PDT: SINGLET O₂ TRANSFER",
    inCol: "#ef4444",
    outCol: "#f43f5e",
  },
};

export function Theme2Home() {
  const basePath = "/theme-2";
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mode, setMode] = useState<PhotonMode>("fluorescence");
  const modeRef = useRef<PhotonMode>("fluorescence");

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let visible = true;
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

    const photons = Array.from({ length: 24 }, (_, i) => ({
      p: i / 24,
      oy: ((i % 7) - 3) * 10,
      ang: ((i % 9) - 4) * 0.22,
    }));

    const draw = () => {
      if (visible) {
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);
        const cfg = MODE_CONFIG[modeRef.current];
        const srcX = w * 0.08;
        const lensX = w * 0.35;
        const cellX = w * 0.66;
        const detX = w * 0.9;
        const cy = h * 0.5;

        ctx.strokeStyle = "rgba(148,163,184,0.16)";
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(srcX, cy);
        ctx.lineTo(detX, cy);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = cfg.inCol;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(srcX - 16, cy - 26, 20, 52);

        ctx.beginPath();
        ctx.ellipse(lensX, cy, 11, h * 0.27, 0, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(56,189,248,0.14)";
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(cellX, cy, h * 0.22, h * 0.18, 0.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(16,185,129,0.12)";
        ctx.strokeStyle = cfg.outCol;
        ctx.fill();
        ctx.stroke();

        ctx.strokeRect(detX, cy - 32, 10, 64);

        photons.forEach((ph) => {
          ph.p += 0.0045;
          if (ph.p > 1) ph.p = 0;
          let x = srcX;
          let y = cy;
          let col = cfg.inCol;
          let r = 2.5;
          if (ph.p < 0.33) {
            const t = ph.p / 0.33;
            x = srcX + t * (lensX - srcX);
            y = cy + ph.oy;
          } else if (ph.p < 0.66) {
            const t = (ph.p - 0.33) / 0.33;
            x = lensX + t * (cellX - lensX);
            y = cy + ph.oy * (1 - t);
          } else {
            const t = (ph.p - 0.66) / 0.34;
            x = cellX + t * (detX - cellX);
            col = cfg.outCol;
            y =
              modeRef.current === "scattering"
                ? cy + Math.sin(ph.ang) * t * (h * 0.32)
                : cy + Math.sin(ph.ang * 0.5) * t * (h * 0.16);
            if (modeRef.current === "absorption") r = Math.max(0.6, 2.5 * (1 - t * 0.8));
          }
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fillStyle = col;
          ctx.fill();
        });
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

  return (
    <div className="bg-[#020617] text-slate-100">
      {/* Immersive Dark Photon-Journey Hero */}
      <section className="relative overflow-hidden border-b border-slate-800">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(34,211,238,0.16),_transparent_55%)]"
        />
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20 relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] text-[#22D3EE]">
              <Sparkles className="h-3 w-3" />
              <span>THE JOURNEY OF A PHOTON</span>
            </div>
            <h1 className="font-[var(--font-space-grotesk)] text-4xl font-bold tracking-tight text-white sm:text-5xl leading-[1.06]">
              Coherent Light. <span className="text-[#22D3EE]">Cellular Precision.</span>
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">{CENTRE_INFO.mission}</p>

            <div className="grid grid-cols-2 gap-2 pt-1">
              {(Object.keys(MODE_CONFIG) as PhotonMode[]).map((k) => (
                <button
                  key={k}
                  onClick={() => setMode(k)}
                  className={`p-2.5 rounded-lg border text-left font-mono text-xs transition cursor-pointer ${
                    mode === k
                      ? "border-[#22D3EE] bg-cyan-500/10 text-[#22D3EE]"
                      : "border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-600"
                  }`}
                >
                  <div className="font-bold">{MODE_CONFIG[k].label}</div>
                  <div className="text-[11px] opacity-75">{MODE_CONFIG[k].sub}</div>
                </button>
              ))}
            </div>
          </motion.div>

          <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#0B1222] p-4 shadow-2xl space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-slate-400">
              <span>OPTICAL BENCH // SOURCE → LENS → CELL → DETECTOR</span>
              <span className="text-[#22D3EE]">{MODE_CONFIG[mode].readout}</span>
            </div>
            <canvas
              ref={canvasRef}
              className="w-full h-64 sm:h-72 rounded-xl border border-slate-800 bg-[#02050d] block"
            />
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={`${basePath}/research`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#22D3EE] px-4 py-2 text-xs font-bold text-[#020617] hover:bg-[#67E8F9] transition"
              >
                <span>Research Matrix</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={`${basePath}/technologies`}
                className="inline-flex items-center gap-2 rounded-lg border border-indigo-400/40 bg-indigo-500/10 px-4 py-2 text-xs font-semibold text-[#818CF8]"
              >
                TRL Pipeline
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Research Matrix */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="font-mono text-xs text-[#22D3EE]">// BENTO RESEARCH MATRIX</span>
            <h2 className="mt-1 font-[var(--font-space-grotesk)] text-3xl font-bold">
              Active Optical Divisions
            </h2>
          </div>
          <Link href={`${basePath}/research`} className="font-mono text-xs text-[#22D3EE] hover:underline">
            View All ({RESEARCH_AREAS.length}) →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          {RESEARCH_AREAS.slice(0, 6).map((area, idx) => (
            <motion.div
              key={area.slug}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className={`${
                idx === 0 ? "md:col-span-4" : idx === 1 ? "md:col-span-2" : "md:col-span-3"
              } rounded-2xl border border-slate-800 bg-[#0B1222] p-6 flex flex-col justify-between hover:border-[#22D3EE]/60 transition`}
            >
              <div>
                <div className="flex items-center justify-between font-mono text-xs text-[#22D3EE]">
                  <span>BP-0{idx + 1}</span>
                  <span>{area.metricsLabel}</span>
                </div>
                <h3 className="mt-2 font-[var(--font-space-grotesk)] text-xl font-bold text-white">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{area.shortDescription}</p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-800/80 flex justify-between items-center font-mono text-xs">
                <span className="text-slate-500">{area.keyFocus[0]}</span>
                <Link href={`${basePath}/research/${area.slug}`} className="text-[#22D3EE]">
                  Inspect →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Labs & Publications Strip */}
      <section className="border-t border-slate-800 bg-[#050B18] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-3">
            <div className="font-mono text-xs text-[#818CF8]">// CORE OPTICAL VAULTS</div>
            {LABORATORIES.slice(0, 4).map((lab) => (
              <div key={lab.id} className="rounded-xl border border-slate-800 bg-[#0B1222] p-4 flex justify-between items-center">
                <div>
                  <div className="font-semibold text-sm text-white">{lab.shortName}</div>
                  <div className="text-xs text-slate-400">{lab.inCharge}</div>
                </div>
                <Link href={`${basePath}/laboratories`} className="font-mono text-xs text-[#22D3EE]">
                  Access →
                </Link>
              </div>
            ))}
          </div>
          <div className="space-y-3">
            <div className="font-mono text-xs text-[#22D3EE]">// RECENT LITERATURE</div>
            {PUBLICATIONS.slice(0, 4).map((pub) => (
              <div key={pub.id} className="rounded-xl border border-slate-800 bg-[#0B1222] p-4">
                <div className="font-mono text-[11px] text-[#818CF8]">{pub.venue} • {pub.year}</div>
                <div className="font-medium text-sm text-slate-200 mt-1">{pub.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

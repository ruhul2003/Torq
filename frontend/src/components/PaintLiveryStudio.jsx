"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Palette, Sparkles, Check } from "lucide-react";

const LIVERIES = [
  {
    id: "obsidian",
    name: "Obsidian Liquid Metal",
    code: "PTS-001",
    hex: "#111827",
    accent: "#38bdf8",
    finish: "6-Layer Satin Clearcoat",
  },
  {
    id: "monaco-blue",
    name: "Monaco Deep Sapphire",
    code: "PTS-042",
    hex: "#0c4a6e",
    accent: "#7dd3fc",
    finish: "Metallic Flake Pearlescent",
  },
  {
    id: "corsa-rosso",
    name: "Rosso Corsa Heritage",
    code: "PTS-088",
    hex: "#991b1b",
    accent: "#fca5a5",
    finish: "Triple-Stage Racing Lacquer",
  },
  {
    id: "emerald",
    name: "British Racing Jade",
    code: "PTS-114",
    hex: "#064e3b",
    accent: "#6ee7b7",
    finish: "Hand-Polished Heritage Gloss",
  },
  {
    id: "titanium",
    name: "Raw Brushed Titanium",
    code: "PTS-209",
    hex: "#52525b",
    accent: "#e4e4e7",
    finish: "Exposed Micro-Bead Ceramic",
  },
];

export default function PaintLiveryStudio() {
  const [selected, setSelected] = useState(LIVERIES[0]);

  return (
    <section className="py-20 bg-neutral-900/50 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-mono text-sky-400 mb-3">
              <Palette className="w-3.5 h-3.5" />
              <span>PAINT-TO-SAMPLE BESPOKE LIVERY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight">
              Atelier Lacquer &amp; Carbon Finish
            </h2>
            <p className="mt-2 text-sm sm:text-base text-neutral-400 max-w-xl">
              Preview hand-sprayed multi-stage coachwork pigments calibrated under daylight spectrum sensors.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-white/10 bg-black/50 p-6 sm:p-10 backdrop-blur-xl">
          {/* Interactive Metallic Preview Orb & Car Backdrop */}
          <div className="lg:col-span-6 relative h-72 rounded-2xl overflow-hidden border border-white/10 flex items-center justify-center">
            <motion.div
              animate={{ backgroundColor: selected.hex }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 opacity-85"
            />
            <motion.div
              animate={{ x: ["-30%", "130%"] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
              className="absolute inset-y-0 w-36 bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 pointer-events-none"
            />
            <div className="relative z-10 text-center p-6 rounded-2xl bg-black/55 backdrop-blur-md border border-white/15 max-w-xs">
              <div className="text-[10px] font-mono tracking-widest text-neutral-300 uppercase">
                {selected.code} • {selected.finish}
              </div>
              <div className="text-xl font-display font-bold text-white mt-1">
                {selected.name}
              </div>
              <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[11px] font-mono text-sky-300">
                <Sparkles className="w-3 h-3" />
                <span>Self-Healing Nano Ceramic</span>
              </div>
            </div>
          </div>

          {/* Swatch Grid */}
          <div className="lg:col-span-6 space-y-3">
            {LIVERIES.map((livery) => {
              const active = selected.id === livery.id;
              return (
                <motion.button
                  key={livery.id}
                  type="button"
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setSelected(livery)}
                  className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-colors cursor-pointer ${
                    active
                      ? "bg-white/10 border-sky-400/70 shadow-lg"
                      : "bg-white/[0.03] border-white/10 hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className="w-8 h-8 rounded-full border-2 border-white/30 shadow-inner shrink-0"
                      style={{ backgroundColor: livery.hex }}
                    />
                    <div>
                      <div className="text-sm font-bold text-white">{livery.name}</div>
                      <div className="text-[11px] font-mono text-neutral-400">{livery.finish}</div>
                    </div>
                  </div>
                  {active && <Check className="w-4 h-4 text-sky-400" />}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Layers, Check } from "lucide-react";

const WEAVES = [
  { id: "twill", name: "2x2 Aerospace Twill", weight: "198 g/m²", tensile: "4,900 MPa", bg: "from-neutral-800 via-neutral-900 to-black" },
  { id: "forged", name: "Forged Marble Carbon", weight: "215 g/m²", tensile: "5,200 MPa", bg: "from-zinc-800 via-stone-900 to-neutral-950" },
  { id: "kevlar", name: "Titanium-Kevlar Weave", weight: "205 g/m²", tensile: "5,650 MPa", bg: "from-slate-800 via-sky-950/60 to-black" },
];

export default function CarbonWeaveExplorer() {
  const [selected, setSelected] = useState(WEAVES[0]);

  return (
    <section className="py-20 bg-neutral-900/40 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-neutral-300 mb-3">
              <Layers className="w-3.5 h-3.5 text-sky-400" />
              <span>AUTOCLAVE COMPOSITE ENGINEERING</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
              Monocoque Carbon Layup
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0.6, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className={`lg:col-span-6 h-64 rounded-3xl border border-white/15 bg-gradient-to-br ${selected.bg} p-8 flex flex-col justify-between relative overflow-hidden`}
          >
            <div className="tech-grid absolute inset-0 opacity-30 pointer-events-none" />
            <div className="relative z-10 text-xs font-mono text-sky-400 uppercase tracking-widest">
              AUTOCLAVE CURED • 6 BAR
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl font-display font-bold text-white">{selected.name}</h3>
              <div className="mt-2 flex gap-6 text-xs font-mono text-neutral-300">
                <span>Density: <strong className="text-white">{selected.weight}</strong></span>
                <span>Tensile: <strong className="text-emerald-400">{selected.tensile}</strong></span>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-6 space-y-3">
            {WEAVES.map((w) => {
              const active = selected.id === w.id;
              return (
                <motion.button
                  key={w.id}
                  type="button"
                  whileHover={{ x: 4 }}
                  onClick={() => setSelected(w)}
                  className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between cursor-pointer transition-colors ${
                    active
                      ? "bg-white/10 border-sky-400/70 ring-1 ring-sky-400/40"
                      : "bg-white/[0.02] border-white/10 hover:border-white/20"
                  }`}
                >
                  <div>
                    <div className="text-sm font-bold text-white">{w.name}</div>
                    <div className="text-xs font-mono text-neutral-400 mt-0.5">
                      {w.weight} • {w.tensile}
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

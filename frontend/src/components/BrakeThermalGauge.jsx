"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Disc, Flame } from "lucide-react";
import { SPRING_SNAPPY } from "@/lib/motion";

const BRAKE_BANDS = [
  { id: "street", label: "Urban Cruise", temp: 185, mu: "0.41", glow: "from-sky-500/30 to-cyan-400/10" },
  { id: "spirited", label: "Mountain Pass", temp: 420, mu: "0.49", glow: "from-amber-500/40 to-orange-500/15" },
  { id: "corsa", label: "Le Mans Threshold", temp: 780, mu: "0.56", glow: "from-red-600/50 to-amber-500/20" },
];

export default function BrakeThermalGauge() {
  const [band, setBand] = useState(BRAKE_BANDS[1]);

  return (
    <section className="py-20 bg-neutral-950 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-xs font-mono text-rose-400 mb-3">
              <Flame className="w-3.5 h-3.5" />
              <span>420MM SILICON CARBIDE MATRIX</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
              Carbon Ceramic Thermal Window
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {BRAKE_BANDS.map((item) => {
              const active = band.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setBand(item)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider cursor-pointer ${
                    active ? "text-black" : "bg-white/5 border border-white/10 text-neutral-400 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="brakeBandActivePill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-xl bg-amber-400"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-neutral-900/60 p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 flex justify-center">
            <motion.div
              key={band.id}
              initial={{ scale: 0.94, opacity: 0.7 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35 }}
              className={`w-48 h-48 rounded-full border-4 border-white/15 bg-gradient-to-br ${band.glow} flex flex-col items-center justify-center shadow-2xl`}
            >
              <Disc className="w-8 h-8 text-amber-400 mb-1" />
              <span className="text-3xl font-mono font-black text-white">{band.temp}°C</span>
              <span className="text-[10px] font-mono text-neutral-400 uppercase mt-1">ROTOR CORE</span>
            </motion.div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 gap-4">
            <motion.div
              whileHover={{ y: -3 }}
              className="p-5 rounded-2xl bg-black/40 border border-white/10 hover:border-amber-500/40 transition-colors"
            >
              <div className="text-[10px] font-mono text-neutral-400">FRICTION COEFFICIENT</div>
              <div className="text-3xl font-mono font-bold text-amber-400 mt-1">μ {band.mu}</div>
            </motion.div>
            <motion.div
              whileHover={{ y: -3 }}
              className="p-5 rounded-2xl bg-black/40 border border-white/10 hover:border-emerald-500/40 transition-colors"
            >
              <div className="text-[10px] font-mono text-neutral-400">FADE RESISTANCE</div>
              <div className="text-2xl font-mono font-bold text-emerald-400 mt-1">Zero Fade</div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

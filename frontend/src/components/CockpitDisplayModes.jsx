"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Monitor } from "lucide-react";
import { SPRING_SNAPPY } from "@/lib/motion";

const CLUSTER_MODES = [
  { id: "stealth", name: "Night Stealth", layout: "Minimal Speed & Power", accent: "text-neutral-300", border: "border-white/20" },
  { id: "tour", name: "Grand Navigation", layout: "3D Map & Range Telemetry", accent: "text-sky-400", border: "border-sky-500/40" },
  { id: "corsa", name: "Corsa Telemetry", layout: "Lap Delta, Brake Temp & G-Meter", accent: "text-amber-400", border: "border-amber-500/50" },
];

export default function CockpitDisplayModes() {
  const [mode, setMode] = useState(CLUSTER_MODES[1]);

  return (
    <section className="py-16 bg-neutral-900/50 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-sky-400 uppercase mb-2">
              <Monitor className="w-4 h-4" />
              <span>OLED CURVED INSTRUMENT CLUSTER</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-display font-bold">
              Digital Driver Display Modes
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {CLUSTER_MODES.map((item) => {
              const active = mode.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMode(item)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider cursor-pointer ${
                    active ? "text-black" : "bg-white/5 border border-white/10 text-neutral-400 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="cockpitClusterPill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-xl bg-white"
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          key={mode.id}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className={`p-8 rounded-3xl bg-black/70 border ${mode.border} flex flex-col sm:flex-row items-center justify-between gap-6`}
        >
          <div>
            <div className="text-[10px] font-mono text-neutral-400 uppercase">ACTIVE HUD PROFILE</div>
            <div className={`text-2xl font-display font-bold mt-1 ${mode.accent}`}>{mode.name}</div>
            <div className="text-xs text-neutral-400 mt-1">{mode.layout}</div>
          </div>
          <div className="text-right font-mono">
            <div className="text-4xl font-black text-white">120 Hz</div>
            <div className="text-[10px] text-emerald-400 uppercase">ZERO LATENCY GLASS</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

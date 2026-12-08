"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpDown, Compass } from "lucide-react";
import { SPRING_SMOOTH } from "@/lib/motion";

const RIDE_HEIGHTS = [
  { id: "corsa", name: "Corsa Low", clearanceMm: 82, offsetY: 16, stiffness: "98 N/mm", note: "Maximum ground-effect venturi seal." },
  { id: "touring", name: "Grand Tour", clearanceMm: 112, offsetY: 0, stiffness: "64 N/mm", note: "Predictive LiDAR road-scan comfort." },
  { id: "lift", name: "Nose Lift", clearanceMm: 152, offsetY: -18, stiffness: "72 N/mm", note: "Ramp & Monaco cobble clearance." },
];

export default function SuspensionVisualizer() {
  const [active, setActive] = useState(RIDE_HEIGHTS[1]);

  return (
    <section className="py-20 bg-neutral-950 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-mono text-sky-400 mb-3">
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>ACTIVE HYDRAULIC PUSHROD CHASSIS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
              Adaptive Ride Geometry
            </h2>
          </div>

          <div className="flex gap-2">
            {RIDE_HEIGHTS.map((item) => (
              <motion.button
                key={item.id}
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActive(item)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors ${
                  active.id === item.id
                    ? "bg-white text-black shadow-lg"
                    : "bg-white/5 border border-white/10 text-neutral-400 hover:text-white"
                }`}
              >
                {item.name}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-neutral-900/60 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 relative h-56 rounded-2xl bg-black/60 border border-white/10 flex flex-col items-center justify-end pb-8 overflow-hidden">
            <motion.div
              animate={{ y: active.offsetY }}
              transition={SPRING_SMOOTH}
              className="w-64 sm:w-80 h-20 rounded-2xl bg-gradient-to-r from-sky-500/20 via-white/15 to-sky-500/20 border border-sky-400/50 flex items-center justify-center shadow-[0_12px_30px_rgba(56,189,248,0.2)]"
            >
              <span className="font-mono text-xs tracking-widest text-sky-300 font-bold">
                CHASSIS CLEARANCE: {active.clearanceMm} MM
              </span>
            </motion.div>
            <div className="w-11/12 h-[2px] bg-gradient-to-r from-transparent via-white/30 to-transparent mt-4" />
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="text-[10px] font-mono text-neutral-400">SPRING RATE CALIBRATION</div>
              <div className="text-2xl font-mono font-bold text-sky-400 mt-1">{active.stiffness}</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="text-[10px] font-mono text-neutral-400 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-emerald-400" />
                <span>CHASSIS BEHAVIOR</span>
              </div>
              <div className="text-sm text-neutral-200 mt-1">{active.note}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, Flame, Zap } from "lucide-react";
import { SPRING_SNAPPY } from "@/lib/motion";

const DYNO_PROFILES = [
  {
    id: "apex",
    name: "Apex GT Quad-Motor",
    peakHp: "1,450 HP",
    peakTorque: "1,320 lb-ft",
    points: [28, 48, 66, 82, 92, 98, 100, 97, 94],
    accent: "from-sky-500 to-cyan-300",
  },
  {
    id: "stradale",
    name: "Stradale V12 Corsa",
    peakHp: "840 HP",
    peakTorque: "560 lb-ft",
    points: [18, 30, 44, 58, 71, 84, 93, 100, 96],
    accent: "from-amber-500 to-rose-500",
  },
  {
    id: "phantom",
    name: "Phantom Nero Hyper",
    peakHp: "1,600 HP",
    peakTorque: "1,480 lb-ft",
    points: [35, 56, 74, 88, 96, 100, 99, 96, 92],
    accent: "from-indigo-500 to-sky-400",
  },
];

const RPM_BANDS = ["2K", "3K", "4K", "5K", "6K", "7K", "8K", "9K", "10K"];

export default function DynoPowerCurve() {
  const [selected, setSelected] = useState(DYNO_PROFILES[0]);

  return (
    <section className="py-20 bg-neutral-950 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-mono text-sky-400 mb-3">
              <Activity className="w-3.5 h-3.5" />
              <span>CHASSIS DYNAMOMETER TELEMETRY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight">
              Power &amp; Torque Delivery Curve
            </h2>
            <p className="mt-2 text-sm sm:text-base text-neutral-400 max-w-xl">
              Compare calibrated wheel output across RPM bands from low-end launch torque to peak top-end velocity.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {DYNO_PROFILES.map((profile) => {
              const active = selected.id === profile.id;
              return (
                <button
                  key={profile.id}
                  type="button"
                  onClick={() => setSelected(profile)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors ${
                    active
                      ? "text-black"
                      : "bg-white/5 border border-white/10 text-neutral-400 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="dynoProfileActivePill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-xl bg-white"
                    />
                  )}
                  <span className="relative z-10">{profile.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-neutral-900/60 p-6 sm:p-10 backdrop-blur-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <div className="h-56 flex items-end justify-between gap-2 sm:gap-3 px-2 pt-4 border-b border-white/10">
                {selected.points.map((pct, i) => (
                  <div key={RPM_BANDS[i]} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${pct}%` }}
                      transition={{ duration: 0.55, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                      className={`w-full rounded-t-lg bg-gradient-to-t ${selected.accent} shadow-[0_0_18px_rgba(56,189,248,0.2)]`}
                    />
                  </div>
                ))}
              </div>
              <div className="flex justify-between px-2 pt-2.5 text-[11px] font-mono text-neutral-400">
                {RPM_BANDS.map((rpm) => (
                  <span key={rpm}>{rpm}</span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 space-y-3">
              <motion.div
                whileHover={{ y: -3 }}
                className="p-4 rounded-2xl bg-black/40 border border-white/10 hover:border-sky-500/40 transition-colors"
              >
                <div className="text-[10px] font-mono text-neutral-400 uppercase flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-sky-400" />
                  <span>PEAK HORSEPOWER</span>
                </div>
                <div className="text-3xl font-display font-black text-white mt-1 font-mono">
                  {selected.peakHp}
                </div>
              </motion.div>
              <motion.div
                whileHover={{ y: -3 }}
                className="p-4 rounded-2xl bg-black/40 border border-white/10 hover:border-amber-500/40 transition-colors"
              >
                <div className="text-[10px] font-mono text-neutral-400 uppercase flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-amber-400" />
                  <span>INSTANT PEAK TORQUE</span>
                </div>
                <div className="text-3xl font-display font-black text-sky-400 mt-1 font-mono">
                  {selected.peakTorque}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

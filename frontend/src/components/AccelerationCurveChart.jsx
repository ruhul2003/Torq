"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Gauge } from "lucide-react";
import { SPRING_SNAPPY } from "@/lib/motion";

const SPRINT_MODES = [
  { id: "0-60", label: "0–60 MPH", time: "1.62s", gForce: "1.68 G", barWidth: "35%" },
  { id: "0-100", label: "0–100 MPH", time: "3.14s", gForce: "1.54 G", barWidth: "62%" },
  { id: "0-200", label: "0–200 MPH", time: "9.85s", gForce: "1.22 G", barWidth: "100%" },
];

export default function AccelerationCurveChart() {
  const [active, setActive] = useState(SPRINT_MODES[0]);

  return (
    <section className="py-16 bg-neutral-950 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-sky-400 uppercase mb-2">
              <Gauge className="w-4 h-4" />
              <span>LONGITUDINAL LAUNCH TELEMETRY</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-display font-bold">
              Instantaneous Sprint Envelope
            </h3>
          </div>

          <div className="flex gap-2">
            {SPRINT_MODES.map((m) => {
              const selected = active.id === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActive(m)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-mono uppercase cursor-pointer ${
                    selected ? "text-black font-bold" : "bg-white/5 border border-white/10 text-neutral-400 hover:text-white"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="accelCurveTabPill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-xl bg-sky-400"
                    />
                  )}
                  <span className="relative z-10">{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl border border-white/10 bg-neutral-900/60 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono text-neutral-400 uppercase block">RECORDED TIME</span>
              <motion.span
                key={active.time}
                initial={{ opacity: 0.4, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl sm:text-5xl font-mono font-black text-sky-400"
              >
                {active.time}
              </motion.span>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono text-neutral-400 uppercase block">PEAK LAUNCH LOAD</span>
              <span className="text-2xl font-mono font-bold text-emerald-400">{active.gForce}</span>
            </div>
          </div>

          <div className="h-3 w-full rounded-full bg-white/10 overflow-hidden">
            <motion.div
              animate={{ width: active.barWidth }}
              transition={{ type: "spring", stiffness: 220, damping: 26 }}
              className="h-full rounded-full bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

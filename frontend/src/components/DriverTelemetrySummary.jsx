"use client";

import { motion } from "framer-motion";
import { Activity } from "lucide-react";

const SECTORS = [
  { sector: "SECTOR 1", time: "21.48s", delta: "-0.14s", speed: "312 km/h" },
  { sector: "SECTOR 2", time: "38.02s", delta: "-0.28s", speed: "268 km/h" },
  { sector: "SECTOR 3", time: "24.19s", delta: "-0.09s", speed: "338 km/h" },
];

export default function DriverTelemetrySummary() {
  return (
    <section className="py-16 bg-neutral-900/40 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4">
        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase mb-6">
          <Activity className="w-4 h-4" />
          <span>LIVE TRANSPONDER SECTOR SPLITS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SECTORS.map((s, idx) => (
            <motion.div
              key={s.sector}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -3 }}
              className="p-5 rounded-2xl bg-black/50 border border-white/10 flex items-center justify-between"
            >
              <div>
                <div className="text-[10px] font-mono text-neutral-400">{s.sector}</div>
                <div className="text-2xl font-mono font-bold text-white mt-0.5">{s.time}</div>
                <div className="text-[11px] font-mono text-neutral-400 mt-1">Trap: {s.speed}</div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs font-mono font-bold text-emerald-400">
                {s.delta}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

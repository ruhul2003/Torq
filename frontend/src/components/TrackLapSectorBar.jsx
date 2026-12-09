"use client";

import { motion } from "framer-motion";
import { Timer } from "lucide-react";

const SPLITS = [
  { label: "S1", pct: 32, color: "bg-emerald-400" },
  { label: "S2", pct: 41, color: "bg-sky-400" },
  { label: "S3", pct: 27, color: "bg-amber-400" },
];

export default function TrackLapSectorBar() {
  return (
    <div className="py-10 bg-neutral-900/50 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4 space-y-3">
        <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
          <span className="inline-flex items-center gap-1.5 text-sky-400">
            <Timer className="w-3.5 h-3.5" />
            <span>NORDSCHLEIFE SECTOR DISTRIBUTION</span>
          </span>
          <span className="text-emerald-400 font-bold">6:28.44 BENCHMARK</span>
        </div>

        <div className="h-3 w-full rounded-full bg-white/10 overflow-hidden flex gap-0.5 p-0.5">
          {SPLITS.map((s, idx) => (
            <motion.div
              key={s.label}
              initial={{ width: 0 }}
              whileInView={{ width: `${s.pct}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.12 }}
              className={`h-full rounded-full ${s.color}`}
              title={`${s.label}: ${s.pct}%`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

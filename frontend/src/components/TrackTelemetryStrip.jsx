"use client";

import { motion } from "framer-motion";
import { Timer, Gauge, Zap } from "lucide-react";

const METRICS = [
  { icon: Timer, label: "SPA SECTOR 2", value: "38.14s" },
  { icon: Gauge, label: "PEAK BRAKE G", value: "2.18 G" },
  { icon: Zap, label: "REGEN RECOVERY", value: "420 kW" },
];

export default function TrackTelemetryStrip() {
  return (
    <div className="py-6 bg-black text-white border-y border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {METRICS.map((m, idx) => {
          const Icon = m.icon;
          return (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.03] border border-white/10"
            >
              <div className="flex items-center gap-2.5 text-xs font-mono text-neutral-400">
                <Icon className="w-4 h-4 text-sky-400" />
                <span>{m.label}</span>
              </div>
              <span className="text-lg font-mono font-bold text-white">{m.value}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

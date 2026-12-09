"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BatteryCharging } from "lucide-react";

const LEVELS = [
  { id: "coast", label: "Pure Coast", kw: 45, decel: "0.12 G" },
  { id: "street", label: "Adaptive Regen", kw: 220, decel: "0.38 G" },
  { id: "track", label: "Max Track Harvest", kw: 420, decel: "0.64 G" },
];

export default function RegenerativeBrakingGauge() {
  const [level, setLevel] = useState(LEVELS[1]);

  return (
    <section className="py-16 bg-neutral-900/50 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase">
            <BatteryCharging className="w-4 h-4" />
            <span>KINETIC ENERGY RECOVERY</span>
          </div>
          <h3 className="text-2xl font-display font-bold">
            {level.label} — {level.kw} kW Harvest
          </h3>
          <p className="text-xs font-mono text-neutral-400">
            Regenerative Deceleration Force: {level.decel}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {LEVELS.map((item) => (
            <motion.button
              key={item.id}
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setLevel(item)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors ${
                level.id === item.id
                  ? "bg-emerald-400 text-black shadow-lg"
                  : "bg-white/5 border border-white/10 text-neutral-300 hover:text-white"
              }`}
            >
              {item.label}
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

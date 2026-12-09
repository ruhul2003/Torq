"use client";

import { motion } from "framer-motion";
import { Sliders } from "lucide-react";

const MODES = [
  { mode: "Stealth", power: "650 HP", clearance: "125 mm", wing: "0°", range: "680 mi" },
  { mode: "GT Touring", power: "1,050 HP", clearance: "112 mm", wing: "8°", range: "620 mi" },
  { mode: "Apex Track", power: "1,450 HP", clearance: "85 mm", wing: "26°", range: "490 mi" },
  { mode: "OverTorq", power: "1,700 HP", clearance: "80 mm", wing: "Airbrake", range: "430 mi" },
];

export default function DriveModeComparisonTable() {
  return (
    <section className="py-16 bg-neutral-950 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-sky-400 uppercase mb-6">
          <Sliders className="w-4 h-4" />
          <span>DRIVE MODE TELEMETRY MATRIX</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MODES.map((m, idx) => (
            <motion.div
              key={m.mode}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              className="p-5 rounded-2xl bg-neutral-900/60 border border-white/10 hover:border-sky-500/40 transition-colors space-y-3"
            >
              <div className="text-base font-display font-bold text-white">{m.mode}</div>
              <div className="space-y-1.5 text-xs font-mono text-neutral-400">
                <div className="flex justify-between">
                  <span>Output</span>
                  <span className="text-sky-400 font-bold">{m.power}</span>
                </div>
                <div className="flex justify-between">
                  <span>Ride Height</span>
                  <span className="text-white">{m.clearance}</span>
                </div>
                <div className="flex justify-between">
                  <span>Rear Wing</span>
                  <span className="text-white">{m.wing}</span>
                </div>
                <div className="flex justify-between">
                  <span>Est. Range</span>
                  <span className="text-emerald-400">{m.range}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

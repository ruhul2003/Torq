"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";

const SPLITS = [
  { id: "balanced", name: "50 / 50 AWD", front: 50, rear: 50 },
  { id: "rwd", name: "20 / 80 Track Bias", front: 20, rear: 80 },
  { id: "launch", name: "40 / 60 Launch", front: 40, rear: 60 },
];

export default function PowerDistributionRing() {
  const [split, setSplit] = useState(SPLITS[1]);

  return (
    <section className="py-14 bg-neutral-900/50 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 w-full md:w-1/2">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-sky-400 uppercase">
            <Zap className="w-4 h-4" />
            <span>AXIAL-FLUX VECTOR SPLIT</span>
          </div>
          <h3 className="text-2xl font-display font-bold">{split.name}</h3>
          <div className="h-3 w-full rounded-full bg-white/10 overflow-hidden flex">
            <motion.div
              animate={{ width: `${split.front}%` }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="h-full bg-sky-400"
            />
            <motion.div
              animate={{ width: `${split.rear}%` }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="h-full bg-emerald-400"
            />
          </div>
          <div className="flex justify-between text-[11px] font-mono text-neutral-400">
            <span>Front Axle: {split.front}%</span>
            <span>Rear Axle: {split.rear}%</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {SPLITS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSplit(s)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                split.id === s.id
                  ? "bg-white text-black"
                  : "bg-white/5 border border-white/10 text-neutral-400 hover:text-white"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

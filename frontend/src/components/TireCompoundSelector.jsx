"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CircleDot } from "lucide-react";
import { SPRING_SNAPPY } from "@/lib/motion";

const COMPOUNDS = [
  { id: "street", name: "Pilot Sport 4S", tempWindow: "15°C – 55°C", lateral: "1.28 G", treadwear: "300 AA" },
  { id: "cup2r", name: "Pilot Sport Cup 2R", tempWindow: "45°C – 95°C", lateral: "1.52 G", treadwear: "140 Track" },
  { id: "slick", name: "Pirelli P Zero Slick", tempWindow: "75°C – 115°C", lateral: "1.84 G", treadwear: "Competition" },
];

export default function TireCompoundSelector() {
  const [selected, setSelected] = useState(COMPOUNDS[1]);

  return (
    <section className="py-16 bg-neutral-950 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 uppercase mb-2">
              <CircleDot className="w-4 h-4" />
              <span>BESPOKE RUBBER &amp; GRIP ENVELOPE</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-display font-bold">
              Tire Compound Calibration
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {COMPOUNDS.map((c) => {
              const active = selected.id === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelected(c)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider cursor-pointer ${
                    active ? "text-black" : "bg-white/5 border border-white/10 text-neutral-400 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="tireCompoundPill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-xl bg-amber-400"
                    />
                  )}
                  <span className="relative z-10">{c.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          key={selected.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          <div className="p-5 rounded-2xl bg-neutral-900/60 border border-white/10">
            <div className="text-[10px] font-mono text-neutral-400">OPTIMAL TEMP WINDOW</div>
            <div className="text-2xl font-mono font-bold text-white mt-1">{selected.tempWindow}</div>
          </div>
          <div className="p-5 rounded-2xl bg-neutral-900/60 border border-white/10">
            <div className="text-[10px] font-mono text-neutral-400">PEAK LATERAL GRIP</div>
            <div className="text-2xl font-mono font-bold text-amber-400 mt-1">{selected.lateral}</div>
          </div>
          <div className="p-5 rounded-2xl bg-neutral-900/60 border border-white/10">
            <div className="text-[10px] font-mono text-neutral-400">HOMOLOGATION</div>
            <div className="text-2xl font-mono font-bold text-emerald-400 mt-1">{selected.treadwear}</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

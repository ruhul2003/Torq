"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";
import { SPRING_SNAPPY } from "@/lib/motion";

const VALVES = [
  { id: "stealth", name: "Stealth Valved", db: "72 dB", desc: "Whisper-quiet urban neighborhood exit." },
  { id: "sport", name: "Titanium Sport", db: "94 dB", desc: "Crisp acoustic overrun crackles on downshift." },
  { id: "corsa", name: "Full Straight Bypass", db: "112 dB", desc: "Unrestricted Inconel racing symphony." },
];

export default function AudioExhaustToggle() {
  const [selected, setSelected] = useState(VALVES[1]);

  return (
    <section className="py-16 bg-neutral-950 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 uppercase mb-2">
            <Volume2 className="w-4 h-4" />
            <span>INCONEL EXHAUST VALVE CONTROL</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-display font-bold flex flex-wrap items-center gap-3">
            <span>{selected.name}</span>
            <motion.span
              key={selected.db}
              initial={{ opacity: 0.4, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="px-3 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-sm font-mono text-amber-400"
            >
              {selected.db}
            </motion.span>
          </h3>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">{selected.desc}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {VALVES.map((v) => {
            const active = selected.id === v.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelected(v)}
                className={`relative px-4 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider cursor-pointer ${
                  active ? "text-black" : "bg-white/5 border border-white/10 text-neutral-300 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="exhaustValveActivePill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-xl bg-amber-400"
                  />
                )}
                <span className="relative z-10">{v.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

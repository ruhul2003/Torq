"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Wind } from "lucide-react";

const ANGLES = [
  { id: "drs", name: "DRS Zero-Drag", deg: -4, load: "140 kg" },
  { id: "tour", name: "Touring Trim", deg: 8, load: "320 kg" },
  { id: "corsa", name: "Corsa Attack", deg: 26, load: "740 kg" },
  { id: "brake", name: "Airbrake Stall", deg: 42, load: "920 kg" },
];

export default function ActiveSpoilerAngles() {
  const [selected, setSelected] = useState(ANGLES[2]);

  return (
    <section className="py-16 bg-neutral-950 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-5 flex flex-col items-center justify-center p-8 rounded-3xl bg-neutral-900/60 border border-white/10">
          <motion.div
            animate={{ rotate: -selected.deg }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="w-40 h-3 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 shadow-[0_0_20px_rgba(56,189,248,0.45)]"
          />
          <div className="mt-6 text-xs font-mono text-neutral-400">
            PITCH ANGLE: <span className="text-sky-400 font-bold">{selected.deg}°</span> • LOAD: <span className="text-emerald-400 font-bold">{selected.load}</span>
          </div>
        </div>

        <div className="md:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-sky-400 uppercase">
            <Wind className="w-4 h-4" />
            <span>HYDRAULIC REAR WING ARTICULATION</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-display font-bold">{selected.name}</h3>
          <div className="flex flex-wrap gap-2">
            {ANGLES.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setSelected(a)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                  selected.id === a.id
                    ? "bg-white text-black"
                    : "bg-white/5 border border-white/10 text-neutral-400 hover:text-white"
                }`}
              >
                {a.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

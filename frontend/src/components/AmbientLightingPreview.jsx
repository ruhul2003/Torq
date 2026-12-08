"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const MOODS = [
  { id: "arctic", name: "Arctic Cyan", hex: "#38bdf8" },
  { id: "amber", name: "Monaco Sunset", hex: "#f59e0b" },
  { id: "violet", name: "Midnight Iris", hex: "#8b5cf6" },
  { id: "emerald", name: "Emerald Pulse", hex: "#10b981" },
];

export default function AmbientLightingPreview() {
  const [mood, setMood] = useState(MOODS[0]);

  return (
    <section className="py-16 bg-neutral-900/40 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-sky-400 uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>64-COLOR FIBER OPTIC AMBIENT LIGHTING</span>
          </div>
          <h3 className="text-2xl font-display font-bold">{mood.name}</h3>
          <motion.div
            animate={{ boxShadow: `0 0 28px ${mood.hex}`, backgroundColor: mood.hex }}
            transition={{ duration: 0.4 }}
            className="w-64 h-1.5 rounded-full"
          />
        </div>

        <div className="flex items-center gap-3">
          {MOODS.map((m) => (
            <motion.button
              key={m.id}
              type="button"
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => setMood(m)}
              style={{ backgroundColor: m.hex }}
              className={`w-9 h-9 rounded-full border-2 cursor-pointer transition-all ${
                mood.id === m.id ? "border-white scale-110 shadow-lg" : "border-white/20"
              }`}
              title={m.name}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

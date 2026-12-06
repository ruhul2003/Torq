"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Scissors } from "lucide-react";

const STITCH_THREADS = [
  { id: "cyan", name: "Hyper Cyan Thread", hex: "#38bdf8" },
  { id: "amber", name: "Giallo Modena", hex: "#f59e0b" },
  { id: "crimson", name: "Rosso Racing", hex: "#ef4444" },
  { id: "emerald", name: "Aston Emerald", hex: "#10b981" },
];

export default function BespokeStitchPreview() {
  const [thread, setThread] = useState(STITCH_THREADS[0]);

  return (
    <section className="py-16 bg-neutral-950 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-sky-400 uppercase">
            <Scissors className="w-3.5 h-3.5" />
            <span>HAND-SEWN CONTRAST STITCHING</span>
          </div>
          <h3 className="text-2xl font-display font-bold">{thread.name}</h3>
          <div className="w-64 h-1 rounded-full overflow-hidden bg-white/10">
            <motion.div
              animate={{ backgroundColor: thread.hex }}
              transition={{ duration: 0.35 }}
              className="h-full w-full border-t-2 border-dashed border-black/40"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          {STITCH_THREADS.map((item) => (
            <motion.button
              key={item.id}
              type="button"
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => setThread(item)}
              style={{ backgroundColor: item.hex }}
              className={`w-9 h-9 rounded-full border-2 cursor-pointer transition-all ${
                thread.id === item.id ? "border-white scale-110 shadow-lg" : "border-white/20"
              }`}
              title={item.name}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

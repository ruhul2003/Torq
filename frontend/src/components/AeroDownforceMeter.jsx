"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Wind } from "lucide-react";

export default function AeroDownforceMeter() {
  const [mph, setMph] = useState(160);
  const kgDownforce = Math.round(Math.pow(mph / 150, 2) * 340);

  return (
    <section className="py-16 bg-neutral-900/50 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-7 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase">
            <Wind className="w-4 h-4" />
            <span>VENTURI DOWNFORCE CALCULATOR</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-display font-bold">
            Active Ground Effect at {mph} MPH
          </h3>
          <input
            type="range"
            min="60"
            max="235"
            value={mph}
            onChange={(e) => setMph(Number(e.target.value))}
            className="w-full max-w-md accent-cyan-400 cursor-pointer h-2 bg-white/10 rounded-lg appearance-none"
          />
        </div>

        <div className="md:col-span-5 p-6 rounded-2xl bg-black/50 border border-white/10 text-center">
          <div className="text-[10px] font-mono text-neutral-400 uppercase">VERTICAL AERO LOAD</div>
          <motion.div
            key={kgDownforce}
            initial={{ opacity: 0.5, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl font-mono font-black text-cyan-400 mt-1"
          >
            {kgDownforce} KG
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Layers } from "lucide-react";

const LAYERS = [
  { name: "Hydrophobic Topcoat", thickness: "45 μm", benefit: "Self-healing thermal memory" },
  { name: "UV Aliphatic Shield", thickness: "180 μm", benefit: "Zero stone-chip delamination" },
  { name: "Nano-Ceramic Bond", thickness: "25 μm", benefit: "9H gloss optical depth" },
];

export default function CeramicPaintProtection() {
  return (
    <section className="py-16 bg-neutral-950 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4">
        <div className="flex items-center gap-2 text-xs font-mono text-sky-400 uppercase mb-6">
          <ShieldCheck className="w-4 h-4" />
          <span>FACTORY PPF &amp; CERAMIC ARMOR</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {LAYERS.map((layer, idx) => (
            <motion.div
              key={layer.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="p-5 rounded-2xl bg-neutral-900/60 border border-white/10 hover:border-sky-500/40 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <Layers className="w-4 h-4 text-sky-400" />
                <span className="text-xs font-mono text-emerald-400 font-bold">{layer.thickness}</span>
              </div>
              <div className="text-base font-display font-bold text-white">{layer.name}</div>
              <div className="text-xs text-neutral-400 mt-1">{layer.benefit}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

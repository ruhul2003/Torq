"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";

const BADGES = [
  "FIA HOMOLOGATED MONOCOQUE",
  "ISO-9001 OEM PROVENANCE",
  "TUV CARBON INTEGRITY CERTIFIED",
  "ZERO-EMISSION HYPER PLATFORM",
];

export default function HeritageBadgeRibbon() {
  return (
    <div className="py-6 bg-neutral-900/60 text-white border-y border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {BADGES.map((badge, idx) => (
          <motion.div
            key={badge}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.06 }}
            className="flex items-center justify-center gap-2 text-[10px] font-mono tracking-widest text-neutral-300 uppercase text-center"
          >
            <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>{badge}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

const PARTNERS = [
  "BREMBO CARBON MATRIX",
  "AKRAPOVIČ TITANIUM",
  "OHLINS RACING TT",
  "MICHELIN PILOT SPORT CUP 2R",
  "PIRELLI P ZERO CORSA",
  "BBS FORGED MONOBLOCK",
  "BURMESTER 4D ACOUSTICS",
  "TORQ STUTTGART ATELIER",
];

export default function LuxuryMarquee() {
  const [paused, setPaused] = useState(false);
  const items = [...PARTNERS, ...PARTNERS];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="w-full py-4 border-y border-neutral-200/70 dark:border-white/10 bg-neutral-100/70 dark:bg-[#07090d] overflow-hidden select-none"
    >
      <motion.div
        className="flex items-center gap-10 whitespace-nowrap"
        animate={paused ? undefined : { x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 28, ease: "linear" }}
      >
        {items.map((partner, idx) => (
          <div
            key={idx}
            className="inline-flex items-center gap-2.5 text-[11px] font-mono tracking-[0.22em] text-neutral-600 dark:text-neutral-400 uppercase"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-sky-500 shrink-0" />
            <span>{partner}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

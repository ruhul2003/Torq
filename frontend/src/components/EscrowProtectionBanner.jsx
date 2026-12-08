"use client";

import { motion } from "framer-motion";
import { Lock, ShieldCheck } from "lucide-react";

export default function EscrowProtectionBanner() {
  return (
    <section className="py-10 bg-neutral-900/60 text-white border-b border-white/10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="w-[95%] max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-display font-bold text-white">
              Swiss Tier-1 Escrow &amp; Title Custody
            </div>
            <div className="text-xs text-neutral-400">
              All vehicle deposits and OEM part settlements are insured up to $2,500,000 until signed delivery.
            </div>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-mono text-emerald-400 shrink-0">
          <ShieldCheck className="w-4 h-4" />
          <span>100% REFUNDABLE ALLOCATION</span>
        </div>
      </motion.div>
    </section>
  );
}

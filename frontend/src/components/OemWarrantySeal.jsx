"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

export default function OemWarrantySeal() {
  return (
    <section className="py-12 bg-neutral-900/40 text-white border-b border-white/10">
      <div className="w-[95%] max-w-4xl mx-auto px-4">
        <motion.div
          whileHover={{ scale: 1.01 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          className="p-6 rounded-3xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-neutral-900 to-sky-500/10 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="text-base font-display font-bold text-white">
                3-Year Direct Factory OEM Seal
              </div>
              <div className="text-xs text-neutral-400">
                Every serialized TORQ part is guaranteed against material defects and laser-verified before dispatch.
              </div>
            </div>
          </div>
          <span className="text-xs font-mono uppercase tracking-widest text-amber-400 shrink-0">
            NFC VERIFIED
          </span>
        </motion.div>
      </div>
    </section>
  );
}

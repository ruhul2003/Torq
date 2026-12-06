"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function DeliveryCountdownBanner() {
  return (
    <section className="py-12 bg-gradient-to-r from-sky-950/60 via-neutral-950 to-indigo-950/60 text-white border-y border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="space-y-1.5 text-center md:text-left"
        >
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-sky-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Q1 STUTTGART BUILD WINDOW OPEN</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-display font-bold">
            Only 7 Bespoke Chassis Slots Remaining
          </h3>
          <p className="text-xs sm:text-sm text-neutral-400">
            Lock your Paint-to-Sample allocation today for priority Q1 enclosed global dispatch.
          </p>
        </motion.div>

        <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
          <Link
            href="/configurator"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-bold text-xs uppercase tracking-wider shadow-lg hover:bg-neutral-200 transition-colors"
          >
            <span>Configure Allocation</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Plane, Clock, ShieldCheck } from "lucide-react";

export default function PrivateJetTransferCard() {
  return (
    <section className="py-14 bg-neutral-950 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="p-6 sm:p-8 rounded-3xl border border-white/10 bg-gradient-to-br from-neutral-900 to-black flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-sky-400 uppercase">
              <Plane className="w-4 h-4" />
              <span>FBO TARMAC CONCIERGE</span>
            </div>
            <h3 className="text-2xl font-display font-bold">
              Direct Private Aviation Handover
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Step off your Gulfstream or Global Express directly into a pre-conditioned TORQ hypercar staged planeside at KTEB, LFMN, or OMDB.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 text-xs font-mono shrink-0">
            <div className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2">
              <Clock className="w-4 h-4 text-sky-400" />
              <span>Tail-Number Sync</span>
            </div>
            <div className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Airside Clearance</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

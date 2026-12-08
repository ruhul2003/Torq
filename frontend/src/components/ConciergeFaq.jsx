"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { LUXURY_EASE } from "@/lib/motion";

const FAQS = [
  {
    q: "How are bespoke TORQ build allocations assigned?",
    a: "Allocations are reserved through our Private Client Desk with a refundable escrow deposit. Once assigned a chassis serial number, you gain direct access to Stuttgart Atelier customization.",
  },
  {
    q: "Do OEM parts include cryptographic provenance certificates?",
    a: "Yes. Every carbon ceramic rotor, titanium exhaust, and forged monoblock component ships in nitrogen-sealed crates with an NFC-verified Certificate of Authenticity.",
  },
  {
    q: "Can hired fleet vehicles be delivered to private airfields or yachts?",
    a: "Our enclosed climate-controlled transporters deliver directly to Monaco Port Hercule, private FBO tarmacs, and European estates with 24/7 concierge handover.",
  },
  {
    q: "What warranty covers the 800V quad-motor solid-state architecture?",
    a: "Every TORQ hypercar carries an 8-year unlimited-mileage powertrain and battery thermal integrity guarantee alongside complimentary annual track telemetry inspections.",
  },
];

export default function ConciergeFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-20 bg-neutral-950 text-white border-b border-white/10">
      <div className="w-[95%] max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-mono text-sky-400 mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>CLIENT CONCIERGE BRIEFING</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
            Acquisition &amp; Ownership Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-colors bg-neutral-900/60 overflow-hidden ${
                  isOpen ? "border-sky-500/40" : "border-white/10 hover:border-white/25"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02] transition-colors"
                >
                  <span className="text-sm sm:text-base font-display font-semibold text-white">
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="shrink-0 text-sky-400"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: LUXURY_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 text-xs sm:text-sm text-neutral-400 leading-relaxed border-t border-white/5 pt-3">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

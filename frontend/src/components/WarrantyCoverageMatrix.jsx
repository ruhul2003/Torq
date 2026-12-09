"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Check } from "lucide-react";
import { STAGGER_CONTAINER, CARD_SCALE_VARIANTS, VIEWPORT_ONCE } from "@/lib/motion";

const PLANS = [
  {
    name: "Factory Sovereign",
    term: "4 Years / Unlimited",
    items: ["Full Powertrain & 800V Core", "24/7 Enclosed Recovery", "Annual Telemetry Audit"],
  },
  {
    name: "Corsa Track Shield",
    term: "6 Years / Circuit Covered",
    items: ["FIA Track Day Coverage", "Ceramic Rotor Replacement", "Mobile Pit Engineer Support"],
  },
  {
    name: "Atelier Forever",
    term: "8 Years / Transferable",
    items: ["Concours Paint Care", "OEM Parts Priority Vault", "Dedicated Flight Concierge"],
  },
];

export default function WarrantyCoverageMatrix() {
  return (
    <section className="py-20 bg-neutral-950 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-400 mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>OWNERSHIP ASSURANCE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
            Comprehensive Protection Tiers
          </h2>
        </div>

        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {PLANS.map((plan, idx) => (
            <motion.div
              key={plan.name}
              variants={CARD_SCALE_VARIANTS}
              whileHover={{ y: -5 }}
              className={`p-6 sm:p-8 rounded-3xl border bg-neutral-900/60 hover:border-emerald-500/40 transition-colors ${
                idx === 1 ? "border-emerald-500/40 ring-1 ring-emerald-500/20" : "border-white/10"
              }`}
            >
              <div className="text-xs font-mono text-emerald-400 uppercase">{plan.term}</div>
              <h3 className="text-xl font-display font-bold text-white mt-1 mb-5">{plan.name}</h3>
              <ul className="space-y-3">
                {plan.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-xs sm:text-sm text-neutral-300">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";
import { STAGGER_CONTAINER, CARD_SCALE_VARIANTS, VIEWPORT_ONCE } from "@/lib/motion";

const STATS = [
  { label: "PEAK QUAD-MOTOR OUTPUT", value: 1700, suffix: " HP" },
  { label: "FASTEST 0-60 MPH SPRINT", value: 1.62, decimals: 2, suffix: "s" },
  { label: "SOLID-STATE TOUR RANGE", value: 680, suffix: " MI" },
  { label: "GLOBAL CONCIERGE HUBS", value: 24, suffix: "+" },
];

export default function FleetCompareStrip() {
  return (
    <section className="py-14 bg-white dark:bg-[#080a0f] border-y border-neutral-200/80 dark:border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4">
        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center"
        >
          {STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={CARD_SCALE_VARIANTS}
              className="p-5 rounded-2xl border border-neutral-200/70 dark:border-white/10 bg-neutral-50/60 dark:bg-white/[0.02]"
            >
              <div className="text-3xl sm:text-4xl font-display font-black text-neutral-950 dark:text-white font-mono">
                <AnimatedCounter
                  value={stat.value}
                  decimals={stat.decimals || 0}
                  suffix={stat.suffix}
                />
              </div>
              <div className="text-[10px] font-mono tracking-widest text-neutral-500 dark:text-neutral-400 mt-1.5 uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

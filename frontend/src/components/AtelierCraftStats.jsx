"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";
import { STAGGER_CONTAINER, CARD_SCALE_VARIANTS, VIEWPORT_ONCE } from "@/lib/motion";

const CRAFT_STATS = [
  { label: "HOURS PER HAND-BUILT CHASSIS", value: 420, suffix: " hrs" },
  { label: "BESPOKE HIDE SAMPLES", value: 180, suffix: "+" },
  { label: "MICRON PAINT TOLERANCE", value: 12, suffix: " μm" },
  { label: "FACTORY INSPECTION CHECKS", value: 1450, suffix: "" },
];

export default function AtelierCraftStats() {
  return (
    <section className="py-14 bg-neutral-950 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4">
        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center"
        >
          {CRAFT_STATS.map((item) => (
            <motion.div
              key={item.label}
              variants={CARD_SCALE_VARIANTS}
              whileHover={{ y: -4 }}
              className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-sky-500/40 transition-colors"
            >
              <div className="text-2xl sm:text-3xl font-mono font-black text-sky-400">
                <AnimatedCounter value={item.value} suffix={item.suffix} />
              </div>
              <div className="text-[10px] font-mono text-neutral-400 mt-1.5 uppercase tracking-wider">
                {item.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

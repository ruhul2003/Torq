"use client";

import { motion } from "framer-motion";
import { Award, Cpu, Zap, Flag } from "lucide-react";
import { STAGGER_CONTAINER, CARD_SCALE_VARIANTS, VIEWPORT_ONCE } from "@/lib/motion";

const MILESTONES = [
  {
    year: "2021",
    title: "Project Monocoque Inception",
    detail: "First forged aerospace carbon tub tested under 42,000 Nm/deg torsional rigidity load in Stuttgart.",
    icon: Cpu,
  },
  {
    year: "2023",
    title: "800V Axial-Flux Breakthrough",
    detail: "Quad-motor torque vectoring platform achieves 0.002-second per-wheel slip calibration.",
    icon: Zap,
  },
  {
    year: "2025",
    title: "Nürburgring Nordschleife Benchmark",
    detail: "TORQ Apex GT Prototype clocks 6:28.44 production-spec lap with active Venturi ground effect.",
    icon: Flag,
  },
  {
    year: "2026",
    title: "Global Bespoke Atelier Launch",
    detail: "Flagship private salons open across Monaco, Dubai, and Beverly Hills with direct OEM parts provenance.",
    icon: Award,
  },
];

export default function HeritageTimeline() {
  return (
    <section className="py-20 bg-neutral-900/40 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-mono uppercase tracking-widest text-sky-400 font-semibold block mb-2">
            ENGINEERING LINEAGE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight">
            Forged Through Velocity
          </h2>
        </div>

        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {MILESTONES.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.year}
                variants={CARD_SCALE_VARIANTS}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="relative p-6 rounded-2xl bg-black/50 border border-white/10 hover:border-sky-500/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-display font-black text-sky-400 font-mono px-2.5 py-0.5 rounded-lg bg-sky-500/10 border border-sky-500/20">
                    {item.year}
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-base font-display font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

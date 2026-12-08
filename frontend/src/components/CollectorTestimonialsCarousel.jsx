"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { LUXURY_EASE } from "@/lib/motion";

const STORIES = [
  {
    owner: "Henrik V.",
    city: "Zurich, Switzerland",
    chassis: "TORQ Apex Hyper GT #014",
    story: "Took delivery via enclosed carrier right before our Alpine pass tour. Zero thermal fade even after three consecutive passes.",
  },
  {
    owner: "Nadia A.",
    city: "Dubai, UAE",
    chassis: "TORQ Phantom Nero #007",
    story: "The bespoke atelier cabin matched my watch dial down to the brushed titanium bezel stitching. Effortless commissioning experience.",
  },
  {
    owner: "Julian M.",
    city: "Monterey, California",
    chassis: "TORQ Le Mans GTE #003",
    story: "Having factory track engineers calibrate the active suspension at Laguna Seca transformed every apex entry.",
  },
];

export default function CollectorTestimonialsCarousel() {
  const [idx, setIdx] = useState(0);

  const prev = () => setIdx((i) => (i === 0 ? STORIES.length - 1 : i - 1));
  const next = () => setIdx((i) => (i === STORIES.length - 1 ? 0 : i + 1));

  const current = STORIES[idx];

  return (
    <section className="py-20 bg-neutral-950 text-white border-b border-white/10">
      <div className="w-[95%] max-w-4xl mx-auto px-4 text-center">
        <span className="text-xs font-mono uppercase tracking-widest text-sky-400 block mb-2">
          COLLECTOR ARCHIVES
        </span>
        <h2 className="text-3xl sm:text-4xl font-display font-bold mb-10">
          Owner Chronicles
        </h2>

        <div className="relative p-8 sm:p-10 rounded-3xl border border-white/10 bg-neutral-900/60 backdrop-blur-xl">
          <Quote className="w-8 h-8 text-sky-500/40 mx-auto mb-4" />
          <AnimatePresence mode="wait">
            <motion.div
              key={current.chassis}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
            >
              <p className="text-base sm:text-xl text-neutral-200 leading-relaxed italic max-w-2xl mx-auto">
                &ldquo;{current.story}&rdquo;
              </p>
              <div className="mt-6">
                <div className="font-display font-bold text-white">{current.owner}</div>
                <div className="text-xs font-mono text-sky-400 mt-0.5">
                  {current.chassis} • {current.city}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={prev}
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 cursor-pointer"
              aria-label="Previous story"
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={next}
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 cursor-pointer"
              aria-label="Next story"
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}

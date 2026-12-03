"use client";

import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const [percent, setPercent] = useState(0);

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      setPercent(Math.round(latest * 100));
    });
  }, [scrollYProgress]);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* Progress Track */}
      <div className="h-[3px] w-full bg-black/5 dark:bg-white/5">
        <motion.div
          className="h-full bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400 origin-left shadow-[0_0_16px_rgba(56,189,248,0.75)]"
          style={{ scaleX }}
        />
      </div>

      {/* Interactive Telemetry Pill */}
      <AnimatePresence>
        {percent > 3 && percent < 98 && (
          <motion.button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            initial={{ opacity: 0, y: -8, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.85 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            className="fixed top-3 right-4 sm:right-6 pointer-events-auto z-50 px-2.5 py-1 rounded-full bg-black/75 dark:bg-neutral-900/90 backdrop-blur-md border border-white/15 text-[10px] font-mono text-neutral-300 flex items-center gap-1.5 shadow-lg cursor-pointer"
            title="Scroll back to top"
          >
            <span className="text-sky-400 font-semibold">{percent}%</span>
            <ArrowUp className="w-2.5 h-2.5 text-neutral-400" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import { LUXURY_EASE, VIEWPORT_ONCE } from "@/lib/motion";

export default function SectionReveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.65, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

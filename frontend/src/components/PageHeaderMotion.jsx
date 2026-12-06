"use client";

import { motion } from "framer-motion";
import { LUXURY_EASE } from "@/lib/motion";

export default function PageHeaderMotion({
  badge,
  title,
  subtitle,
  icon: Icon,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: LUXURY_EASE }}
      className="space-y-3"
    >
      {badge && (
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sky-500/20 bg-sky-500/10 text-sky-600 dark:text-sky-400 text-xs font-mono tracking-widest uppercase">
          {Icon && <Icon className="w-3.5 h-3.5" />}
          <span>{badge}</span>
        </div>
      )}
      <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-neutral-950 dark:text-white">
        {title}
      </h1>
      {subtitle && (
        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

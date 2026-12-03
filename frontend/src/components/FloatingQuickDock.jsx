"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRightLeft, Award, ArrowUp, Sparkles, Search, Heart } from "lucide-react";
import { useGarage } from "@/context/GarageContext";

export default function FloatingQuickDock({
  onOpenChat,
  onOpenCompare,
  onOpenTrack,
}) {
  const [visible, setVisible] = useState(false);
  const { savedVehicles, setIsGarageOpen } = useGarage();

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5 p-2 rounded-full bg-black/80 dark:bg-neutral-900/90 backdrop-blur-2xl border border-white/15 text-white shadow-[0_10px_35px_rgba(0,0,0,0.5)]"
        >
          {/* AI Concierge */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenChat}
            className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 hover:bg-sky-500 hover:text-black transition-colors cursor-pointer text-xs font-semibold"
            title="Chat with AI Concierge"
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span className="hidden sm:inline">Concierge</span>
          </motion.button>

          {/* Command Palette */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => window.dispatchEvent(new Event("torq:open-command-palette"))}
            className="p-2 rounded-full bg-white/5 hover:bg-white/15 transition-colors cursor-pointer"
            title="Quick Search (Ctrl+K)"
          >
            <Search className="w-4 h-4 text-sky-400" />
          </motion.button>

          {/* Vehicle Compare */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={onOpenCompare}
            className="p-2 rounded-full bg-white/5 hover:bg-white/15 transition-colors cursor-pointer"
            title="Compare Hypercars"
          >
            <ArrowRightLeft className="w-4 h-4 text-neutral-300" />
          </motion.button>

          {/* Saved Garage */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => setIsGarageOpen(true)}
            className="relative p-2 rounded-full bg-white/5 hover:bg-white/15 transition-colors cursor-pointer"
            title="Saved Private Garage"
          >
            <Heart className="w-4 h-4 text-rose-400" />
            {savedVehicles.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-rose-500 text-white text-[8px] font-mono font-bold flex items-center justify-center">
                {savedVehicles.length}
              </span>
            )}
          </motion.button>

          {/* Track Drive */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={onOpenTrack}
            className="p-2 rounded-full bg-white/5 hover:bg-white/15 transition-colors cursor-pointer"
            title="Book Track Experience"
          >
            <Award className="w-4 h-4 text-amber-400" />
          </motion.button>

          {/* Divider */}
          <div className="w-[1px] h-4 bg-white/15 mx-1" />

          {/* Back to top */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={scrollToTop}
            className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white transition-colors cursor-pointer"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

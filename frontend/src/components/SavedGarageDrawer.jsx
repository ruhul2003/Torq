"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Sparkles, ArrowUpRight, ShieldCheck } from "lucide-react";
import { useGarage } from "@/context/GarageContext";
import { LUXURY_EASE } from "@/lib/motion";

export default function SavedGarageDrawer() {
  const {
    savedVehicles,
    isGarageOpen,
    setIsGarageOpen,
    removeSavedVehicle,
    clearGarage,
  } = useGarage();

  return (
    <AnimatePresence>
      {isGarageOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsGarageOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.38, ease: LUXURY_EASE }}
            className="relative z-10 w-full max-w-md h-full bg-white dark:bg-neutral-950 border-l border-neutral-200 dark:border-white/10 text-neutral-900 dark:text-white shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-5 sm:p-6 border-b border-neutral-200 dark:border-white/10 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-sky-500">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>PRIVATE GARAGE VAULT</span>
                </div>
                <h3 className="text-lg font-display font-bold mt-0.5">
                  Saved Allocations ({savedVehicles.length})
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setIsGarageOpen(false)}
                className="p-2 rounded-full bg-neutral-100 dark:bg-white/5 hover:bg-neutral-200 dark:hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close garage drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-3">
              {savedVehicles.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
                  <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-500 mb-3">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <p className="font-display font-semibold text-base">
                    Your Private Garage is Empty
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 max-w-xs">
                    Tap the heart icon on any TORQ hypercar in the showroom to curate your personal collection.
                  </p>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {savedVehicles.map((car) => (
                    <motion.div
                      key={car.id}
                      layout
                      initial={{ opacity: 0, y: 12, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 40, scale: 0.95 }}
                      transition={{ duration: 0.25 }}
                      className="p-3.5 rounded-2xl border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-white/[0.03] flex items-center gap-3.5"
                    >
                      <img
                        src={car.image}
                        alt={car.name}
                        className="w-20 h-14 rounded-xl object-cover border border-white/10 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-bold truncate">{car.name}</div>
                        <div className="text-xs font-mono text-sky-500 font-semibold mt-0.5">
                          {car.price}
                        </div>
                        <Link
                          href={`/configurator?model=${car.id}`}
                          onClick={() => setIsGarageOpen(false)}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-neutral-500 hover:text-neutral-900 dark:hover:text-white mt-1"
                        >
                          <span>Configure Build</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </Link>
                      </div>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.12 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => removeSavedVehicle(car.id)}
                        className="p-2 rounded-lg text-neutral-400 hover:text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
                        aria-label={`Remove ${car.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </motion.button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {savedVehicles.length > 0 && (
              <div className="p-5 sm:p-6 border-t border-neutral-200 dark:border-white/10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={clearGarage}
                  className="px-4 py-2 rounded-xl border border-neutral-200 dark:border-white/15 text-xs font-medium text-neutral-500 hover:text-red-500 transition-colors cursor-pointer"
                >
                  Clear All
                </button>
                <Link
                  href="/configurator"
                  onClick={() => setIsGarageOpen(false)}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-black text-xs font-bold uppercase tracking-wider text-center hover:opacity-90 transition-opacity"
                >
                  Open Bespoke Studio
                </Link>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

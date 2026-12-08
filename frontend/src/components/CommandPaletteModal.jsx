"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Car,
  Wrench,
  Sliders,
  Key,
  Heart,
  X,
  ArrowRight,
  Command,
} from "lucide-react";
import { useGarage } from "@/context/GarageContext";
import { LUXURY_EASE } from "@/lib/motion";

const COMMANDS = [
  { label: "Explore Luxury Car Hire Fleet", path: "/hire", icon: Key, tag: "Fleet" },
  { label: "Browse Certified OEM Parts Store", path: "/parts", icon: Wrench, tag: "Parts" },
  { label: "Launch Bespoke Vehicle Configurator", path: "/configurator", icon: Sliders, tag: "Studio" },
  { label: "Manage Hire Reservations", path: "/hire/my-bookings", icon: Car, tag: "Bookings" },
  { label: "Track OEM Part Orders", path: "/parts/orders", icon: Wrench, tag: "Orders" },
];

export default function CommandPaletteModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const { setIsGarageOpen } = useGarage();

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    const onOpenCustom = () => setIsOpen(true);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("torq:open-command-palette", onOpenCustom);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("torq:open-command-palette", onOpenCustom);
    };
  }, []);

  const filtered = COMMANDS.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase()) ||
    c.tag.toLowerCase().includes(query.toLowerCase())
  );

  const navigate = (path) => {
    setIsOpen(false);
    setQuery("");
    router.push(path);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.96 }}
            transition={{ duration: 0.25, ease: LUXURY_EASE }}
            className="relative z-10 w-full max-w-xl rounded-3xl bg-neutral-900 border border-white/15 text-white shadow-2xl overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
              <Search className="w-4 h-4 text-sky-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search TORQ showroom, hire, parts, or studio..."
                className="flex-1 bg-transparent text-sm text-white placeholder-neutral-500 outline-none"
              />
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="p-3 max-h-80 overflow-y-auto space-y-1">
              {filtered.map((cmd) => {
                const Icon = cmd.icon;
                return (
                  <motion.button
                    key={cmd.path}
                    type="button"
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => navigate(cmd.path)}
                    className="w-full px-3.5 py-3 rounded-xl hover:bg-white/10 flex items-center justify-between text-left transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-medium text-white">{cmd.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 text-neutral-400">
                        {cmd.tag}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-neutral-500 group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </motion.button>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setIsGarageOpen(true);
                }}
                className="w-full px-3.5 py-3 rounded-xl hover:bg-white/10 flex items-center justify-between text-left transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-rose-500/10 text-rose-400 flex items-center justify-center">
                    <Heart className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium text-white">Open Saved Private Garage</span>
                </div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 text-neutral-400">
                  Vault
                </span>
              </button>
            </div>

            {/* Footer */}
            <div className="px-5 py-2.5 border-t border-white/10 bg-black/40 flex items-center justify-between text-[11px] font-mono text-neutral-500">
              <span className="flex items-center gap-1.5">
                <Command className="w-3 h-3" />
                <span>Ctrl/Cmd + K to toggle</span>
              </span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

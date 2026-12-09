"use client";

import { motion } from "framer-motion";
import { Bell, Sparkles } from "lucide-react";
import { useToast } from "@/context/ToastContext";

export default function TelemetryAlertToastDemo() {
  const { showToast } = useToast();

  return (
    <section className="py-12 bg-neutral-900/40 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-400 flex items-center justify-center">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-display font-bold">Live Concierge Alert Dispatch</div>
            <div className="text-xs text-neutral-400">
              Preview instant telemetry and private salon notification alerts.
            </div>
          </div>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() =>
            showToast(
              "Stuttgart Atelier slot #04 is ready for specification review.",
              "success",
              "Allocation Alert"
            )
          }
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sky-500 hover:bg-sky-400 text-black font-bold text-xs uppercase tracking-wider cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Test Alert Ping</span>
        </motion.button>
      </div>
    </section>
  );
}

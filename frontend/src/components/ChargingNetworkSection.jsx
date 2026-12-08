"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Zap, MapPin, CheckCircle2, BatteryCharging } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";
import { SPRING_SNAPPY } from "@/lib/motion";

const HUBS = [
  { id: "eu", region: "European Corridor", stations: 420, peakKw: "480 kW", lounge: "Alpine & Riviera Lounges", status: "99.8% Uptime" },
  { id: "na", region: "North America Coast", stations: 360, peakKw: "450 kW", lounge: "Malibu, Aspen & Hamptons", status: "99.4% Uptime" },
  { id: "me", region: "Gulf Hyper-Grid", stations: 115, peakKw: "500 kW", lounge: "Dubai, Abu Dhabi & Riyadh", status: "100% Liquid-Cooled" },
];

export default function ChargingNetworkSection() {
  const [selectedHub, setSelectedHub] = useState(HUBS[0]);

  return (
    <section className="py-20 bg-neutral-950 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-400 mb-3">
              <Zap className="w-3.5 h-3.5" />
              <span>800V ULTRA-RAPID CHARGING GRID</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight">
              Private Hyper-Charge Network
            </h2>
            <p className="mt-2 text-sm sm:text-base text-neutral-400 max-w-xl">
              Seamless Plug &amp; Charge authentication across dedicated liquid-cooled lounges with 10–80% replenishment in 11 minutes.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {HUBS.map((hub) => {
              const active = selectedHub.id === hub.id;
              return (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => setSelectedHub(hub)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors ${
                    active ? "text-black" : "bg-white/5 border border-white/10 text-neutral-400 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="activeChargingHubPill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-xl bg-emerald-400"
                    />
                  )}
                  <span className="relative z-10">{hub.region}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          key={selectedHub.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 sm:p-8 rounded-3xl bg-neutral-900/60 border border-white/10 backdrop-blur-xl"
        >
          <motion.div
            whileHover={{ y: -4 }}
            className="p-5 rounded-2xl bg-black/40 border border-white/10 hover:border-emerald-500/40 transition-colors"
          >
            <div className="text-[10px] font-mono text-neutral-400 uppercase">ACTIVE STATIONS</div>
            <div className="text-4xl font-display font-black text-emerald-400 mt-1 font-mono">
              <AnimatedCounter value={selectedHub.stations} suffix="+" />
            </div>
            <div className="text-xs text-neutral-400 mt-1 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>{selectedHub.lounge}</span>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="p-5 rounded-2xl bg-black/40 border border-white/10 hover:border-sky-500/40 transition-colors"
          >
            <div className="text-[10px] font-mono text-neutral-400 uppercase">PEAK DELIVERY</div>
            <div className="text-4xl font-display font-black text-white mt-1 font-mono">
              {selectedHub.peakKw}
            </div>
            <div className="text-xs text-neutral-400 mt-1 flex items-center gap-1.5">
              <BatteryCharging className="w-3.5 h-3.5 text-sky-400" />
              <span>Cryogenic CCS &amp; NACS Ports</span>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="p-5 rounded-2xl bg-black/40 border border-white/10 hover:border-sky-500/40 transition-colors"
          >
            <div className="text-[10px] font-mono text-neutral-400 uppercase">NETWORK STATUS</div>
            <div className="text-2xl font-display font-bold text-sky-400 mt-2 font-mono">
              {selectedHub.status}
            </div>
            <div className="text-xs text-neutral-400 mt-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Biometric Concierge Access</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

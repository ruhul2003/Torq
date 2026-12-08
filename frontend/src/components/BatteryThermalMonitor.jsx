"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Thermometer, Snowflake, Flame, BatteryCharging } from "lucide-react";
import { SPRING_SNAPPY } from "@/lib/motion";

const THERMAL_MODES = [
  { id: "precondition", label: "Track Pre-Condition", cellTemp: "28°C", flowRate: "32 L/min", powerLimit: "100% Uncapped", tone: "text-emerald-400" },
  { id: "hypercharge", label: "480kW Cryo-Cool", cellTemp: "31°C", flowRate: "48 L/min", powerLimit: "11 Min 10–80%", tone: "text-sky-400" },
  { id: "endurance", label: "Eco Thermal Cruise", cellTemp: "22°C", flowRate: "14 L/min", powerLimit: "660 Mi Target", tone: "text-cyan-400" },
];

export default function BatteryThermalMonitor() {
  const [mode, setMode] = useState(THERMAL_MODES[0]);

  return (
    <section className="py-20 bg-neutral-900/50 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-400 mb-3">
              <Snowflake className="w-3.5 h-3.5" />
              <span>DIELECTRIC IMMERSION COOLING</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
              Solid-State Thermal Core
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {THERMAL_MODES.map((m) => {
              const active = mode.id === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider cursor-pointer ${
                    active ? "text-black" : "bg-white/5 border border-white/10 text-neutral-400 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="thermalModeActivePill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-xl bg-cyan-400"
                    />
                  )}
                  <span className="relative z-10">{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          key={mode.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 sm:p-8 rounded-3xl bg-black/50 border border-white/10"
        >
          <motion.div
            whileHover={{ y: -3 }}
            className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-500/40 transition-colors"
          >
            <div className="text-[10px] font-mono text-neutral-400 flex items-center gap-1.5">
              <Thermometer className="w-3.5 h-3.5 text-cyan-400" />
              <span>CELL PACK TEMP</span>
            </div>
            <div className={`text-3xl font-mono font-black mt-2 ${mode.tone}`}>{mode.cellTemp}</div>
          </motion.div>

          <motion.div
            whileHover={{ y: -3 }}
            className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-amber-500/40 transition-colors"
          >
            <div className="text-[10px] font-mono text-neutral-400 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>DIELECTRIC PUMP FLOW</span>
            </div>
            <div className="text-3xl font-mono font-black text-white mt-2">{mode.flowRate}</div>
          </motion.div>

          <motion.div
            whileHover={{ y: -3 }}
            className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-emerald-500/40 transition-colors"
          >
            <div className="text-[10px] font-mono text-neutral-400 flex items-center gap-1.5">
              <BatteryCharging className="w-3.5 h-3.5 text-emerald-400" />
              <span>OUTPUT ENVELOPE</span>
            </div>
            <div className="text-2xl font-mono font-bold text-white mt-2">{mode.powerLimit}</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

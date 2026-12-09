"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Compass } from "lucide-react";

export default function SteeringTelemetryWidget() {
  const [angle, setAngle] = useState(0);
  const lateralG = (Math.abs(angle) / 45) * 1.48;

  return (
    <section className="py-20 bg-neutral-900/40 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-mono text-sky-400 mb-3">
              <Compass className="w-3.5 h-3.5" />
              <span>BY-WIRE STEERING &amp; REAR AXLE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
              Steering &amp; Lateral G Telemetry
            </h2>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-black/50 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col items-center">
            <motion.div
              animate={{ rotate: angle }}
              transition={{ type: "spring", stiffness: 240, damping: 22 }}
              className="w-44 h-44 rounded-full border-8 border-neutral-800 relative flex items-center justify-center shadow-inner"
            >
              <span className="absolute top-0 w-3 h-4 bg-sky-400 rounded-b-sm" />
              <div className="w-28 h-3 bg-neutral-700 rounded-full" />
              <div className="w-12 h-12 rounded-full bg-neutral-900 border border-white/20 flex items-center justify-center text-xs font-display font-bold">
                TORQ
              </div>
            </motion.div>

            <input
              type="range"
              min="-45"
              max="45"
              value={angle}
              onChange={(e) => setAngle(Number(e.target.value))}
              className="w-full max-w-xs mt-6 accent-sky-400 cursor-pointer h-2 bg-white/10 rounded-lg appearance-none"
            />
            {angle !== 0 && (
              <button
                type="button"
                onClick={() => setAngle(0)}
                className="mt-3 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[10px] font-mono uppercase tracking-wider text-neutral-300 cursor-pointer"
              >
                Center Wheel (0°)
              </button>
            )}
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="text-[10px] font-mono text-neutral-400">STEERING INPUT</div>
              <div className="text-3xl font-mono font-black text-white mt-1">{angle}°</div>
            </div>
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="text-[10px] font-mono text-neutral-400">LATERAL ACCELERATION</div>
              <div className="text-3xl font-mono font-black text-sky-400 mt-1">
                {lateralG.toFixed(2)} G
              </div>
            </div>
            <div className="col-span-2 p-5 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="text-[10px] font-mono text-neutral-400">REAR AXLE COUNTER-STEER</div>
              <div className="text-lg font-mono font-bold text-emerald-400 mt-1">
                {(angle * -0.08).toFixed(1)}° Dynamic Yaw Trim
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Key } from "lucide-react";

const FOB_FINISHES = [
  { id: "carbon", name: "Forged Carbon Billet", hex: "#18181b" },
  { id: "titanium", name: "Brushed Grade-5 Titanium", hex: "#71717a" },
  { id: "gold", name: "24K PVD Satin Champagne", hex: "#ca8a04" },
];

export default function KeyFobCustomizer() {
  const [finish, setFinish] = useState(FOB_FINISHES[0]);

  return (
    <section className="py-14 bg-neutral-950 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <motion.div
            key={finish.id}
            initial={{ rotate: -8, scale: 0.92 }}
            animate={{ rotate: 0, scale: 1 }}
            style={{ backgroundColor: finish.hex }}
            className="w-16 h-24 rounded-2xl border border-white/25 flex flex-col items-center justify-center shadow-xl shrink-0"
          >
            <Key className="w-5 h-5 text-white/90 mb-1" />
            <span className="text-[8px] font-mono tracking-widest text-white/75">TORQ</span>
          </motion.div>

          <div>
            <span className="text-[10px] font-mono text-sky-400 uppercase tracking-widest">
              BESPOKE IGNITION KEY FOB
            </span>
            <h3 className="text-xl sm:text-2xl font-display font-bold mt-0.5">{finish.name}</h3>
            <p className="text-xs text-neutral-400 mt-1">
              CNC-machined key chassis synchronized to your vehicle VIN and biometric profile.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {FOB_FINISHES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFinish(item)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                finish.id === item.id
                  ? "bg-white text-black shadow-md"
                  : "bg-white/5 border border-white/10 text-neutral-400 hover:text-white"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Clock } from "lucide-react";

const DESKS = [
  { region: "Europe & Monaco", hours: "08:00 – 22:00 CET", status: "Active" },
  { region: "North America", hours: "08:00 – 21:00 EST", status: "Active" },
  { region: "Middle East VIP", hours: "24/7 On-Call", status: "Active" },
];

export default function ShowroomConciergeHours() {
  return (
    <section className="py-12 bg-neutral-950 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        {DESKS.map((desk, idx) => (
          <motion.div
            key={desk.region}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.06 }}
            className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between"
          >
            <div>
              <div className="text-sm font-bold text-white">{desk.region}</div>
              <div className="text-xs font-mono text-neutral-400 flex items-center gap-1.5 mt-0.5">
                <Clock className="w-3 h-3 text-sky-400" />
                <span>{desk.hours}</span>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-mono uppercase">
              {desk.status}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { PhoneCall, Mail, MessageSquare, Globe } from "lucide-react";
import { STAGGER_CONTAINER, CARD_SCALE_VARIANTS, VIEWPORT_ONCE } from "@/lib/motion";

const CHANNELS = [
  { icon: PhoneCall, title: "Private Line", value: "+377 98 00 44 10", note: "Monaco Desk 24/7" },
  { icon: Mail, title: "Atelier Briefings", value: "atelier@torqmotors.com", note: "Encrypted Dispatch" },
  { icon: MessageSquare, title: "WhatsApp Concierge", value: "Instant Chauffeur", note: "5 Min Response" },
  { icon: Globe, title: "Helipad Logistics", value: "KTEB / Monaco Heli", note: "Direct Tarmac" },
];

export default function ConciergeSpeedDial() {
  return (
    <section className="py-16 bg-neutral-900/30 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4">
        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {CHANNELS.map((ch) => {
            const Icon = ch.icon;
            return (
              <motion.div
                key={ch.title}
                variants={CARD_SCALE_VARIANTS}
                whileHover={{ y: -4 }}
                className="p-5 rounded-2xl bg-black/40 border border-white/10 hover:border-sky-500/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono text-sky-400 uppercase">{ch.note}</span>
                  <Icon className="w-4 h-4 text-sky-400" />
                </div>
                <div className="text-sm font-bold text-white">{ch.title}</div>
                <div className="text-xs font-mono text-neutral-400 mt-1">{ch.value}</div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

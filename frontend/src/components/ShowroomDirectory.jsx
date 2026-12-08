"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Globe, ArrowUpRight } from "lucide-react";
import { STAGGER_CONTAINER, CARD_SCALE_VARIANTS, VIEWPORT_ONCE } from "@/lib/motion";

const ATELIERS = [
  {
    city: "Monaco",
    salon: "Port Hercule Flagship",
    address: "14 Quai Antoine 1er, 98000 Monaco",
    tz: "Europe/Monaco",
    specialty: "Hypercar Allocation & Yacht Delivery",
  },
  {
    city: "Stuttgart",
    salon: "Engineering Atelier HQ",
    address: "Torqstrasse 1, 70435 Stuttgart",
    tz: "Europe/Berlin",
    specialty: "Factory PDI & Carbon Monocoque Studio",
  },
  {
    city: "Dubai",
    salon: "DIFC Private Vault",
    address: "Gate Village 08, DIFC, Dubai",
    tz: "Asia/Dubai",
    specialty: "Bespoke Desert Spec & Air Freight",
  },
  {
    city: "Beverly Hills",
    salon: "Wilshire Private Lounge",
    address: "9601 Wilshire Blvd, Beverly Hills, CA",
    tz: "America/Los_Angeles",
    specialty: "Pacific Coast Fleet & Track Concierge",
  },
];

function getCityTime(tz) {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: tz,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "--:--";
  }
}

export default function ShowroomDirectory() {
  const [times, setTimes] = useState({});

  useEffect(() => {
    const update = () => {
      const next = {};
      ATELIERS.forEach((a) => {
        next[a.city] = getCityTime(a.tz);
      });
      setTimes(next);
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="py-20 bg-neutral-950 text-white border-b border-white/10">
      <div className="w-[95%] max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-mono text-sky-400 mb-3">
              <Globe className="w-3.5 h-3.5" />
              <span>GLOBAL PRIVATE ATELIERS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight">
              Worldwide Flagship Salons
            </h2>
            <p className="mt-2 text-sm sm:text-base text-neutral-400 max-w-xl">
              By-appointment viewing lounges equipped with VR telemetry walls, material archives, and direct tarmac access.
            </p>
          </div>
        </div>

        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {ATELIERS.map((salon) => (
            <motion.div
              key={salon.city}
              variants={CARD_SCALE_VARIANTS}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="p-6 rounded-2xl bg-neutral-900/60 border border-white/10 hover:border-sky-500/50 hover:ring-1 hover:ring-sky-500/30 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-sky-400 font-semibold">
                    {salon.city}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                    <Clock className="w-3 h-3" />
                    {times[salon.city] || "00:00"}
                  </span>
                </div>

                <h3 className="text-lg font-display font-bold text-white group-hover:text-sky-300 transition-colors">
                  {salon.salon}
                </h3>
                <p className="text-xs text-neutral-400 mt-1.5 flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-neutral-500 shrink-0 mt-0.5" />
                  <span>{salon.address}</span>
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[11px] text-neutral-400 truncate pr-2">
                  {salon.specialty}
                </span>
                <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-sky-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, MapPin, CheckCircle2, Sparkles } from "lucide-react";
import { LUXURY_EASE } from "@/lib/motion";

const SALONS = ["Monaco Port Hercule", "Stuttgart Atelier HQ", "Dubai DIFC Vault", "Beverly Hills Lounge"];

export default function ConciergeAppointmentModal({ isOpen, onClose }) {
  const [salon, setSalon] = useState(SALONS[0]);
  const [date, setDate] = useState("2026-12-18");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 18 }}
          transition={{ duration: 0.28, ease: LUXURY_EASE }}
          className="relative w-full max-w-lg rounded-3xl bg-neutral-900 border border-white/15 text-white p-6 sm:p-8 shadow-2xl"
        >
          <button
            type="button"
            onClick={handleResetClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-mono text-sky-400 mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>PRIVATE SALON VIEWING</span>
                </div>
                <h3 className="text-2xl font-display font-bold">Schedule Atelier Visit</h3>
                <p className="text-xs text-neutral-400 mt-1">
                  Reserve a confidential one-on-one session with a TORQ commissioning specialist.
                </p>
              </div>

              <div>
                <label className="text-[11px] font-mono text-neutral-400 uppercase block mb-1.5">
                  CLIENT NAME
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="text-[11px] font-mono text-neutral-400 uppercase block mb-1.5">
                  PREFERRED FLAGSHIP SALON
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {SALONS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSalon(item)}
                      className={`p-2.5 rounded-xl border text-xs text-left transition-colors cursor-pointer flex items-center gap-1.5 ${
                        salon === item
                          ? "bg-sky-500/15 border-sky-400 text-white font-semibold"
                          : "bg-white/5 border-white/10 text-neutral-400 hover:text-white"
                      }`}
                    >
                      <MapPin className="w-3 h-3 text-sky-400 shrink-0" />
                      <span className="truncate">{item}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[11px] font-mono text-neutral-400 uppercase block mb-1.5">
                  APPOINTMENT DATE
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-white text-black font-bold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors cursor-pointer"
              >
                Confirm Private Viewing
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 space-y-3"
            >
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-2xl font-display font-bold">Viewing Confirmed</h3>
              <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                We look forward to welcoming <strong className="text-white">{name}</strong> at{" "}
                <strong className="text-sky-400">{salon}</strong> on{" "}
                <strong className="text-white">{date}</strong>.
              </p>
              <button
                type="button"
                onClick={handleResetClose}
                className="mt-4 px-6 py-2 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Done
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

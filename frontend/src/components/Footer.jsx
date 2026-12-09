"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Shield, Activity, Github, Twitter, Linkedin } from "lucide-react";
import { VIEWPORT_ONCE, LUXURY_EASE } from "@/lib/motion";

export default function Footer({ onOpenReserve }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail("");
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="relative border-t border-neutral-200/80 dark:border-white/10 bg-white dark:bg-[#050608] text-neutral-800 dark:text-neutral-200">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.6, ease: LUXURY_EASE }}
        className="w-[95%] max-w-[1920px] mx-auto px-4 sm:px-6 pt-16 pb-12"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-neutral-200/80 dark:border-white/10">
          {/* Brand & Mission Statement */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-display font-black text-sm tracking-tighter shadow">
                <span>T</span>
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500 absolute -top-0.5 -right-0.5" />
              </div>
              <span className="font-display font-bold text-xl tracking-[0.2em] text-neutral-950 dark:text-white uppercase">
                TORQ
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-sm">
              Curated electric hypercars, private showroom access, and white-glove delivery for collectors and drivers.
            </p>

            <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>ATELIER TELEMETRY // ACTIVE</span>
            </div>
          </div>

          {/* Nav Columns */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 block">
              FLEET & HIRE
            </span>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link href="/hire" className="hover:text-sky-500 hover:translate-x-0.5 inline-block transition-all">
                  Luxury Car Hire Fleet
                </Link>
              </li>
              <li>
                <Link href="/hire/my-bookings" className="hover:text-sky-500 hover:translate-x-0.5 inline-block transition-all">
                  Hire Reservations
                </Link>
              </li>
              <li>
                <Link href="/#inventory" className="hover:text-sky-500 hover:translate-x-0.5 inline-block transition-all">
                  Showroom Inventory
                </Link>
              </li>
              <li>
                <Link href="/configurator" className="hover:text-sky-500 hover:translate-x-0.5 inline-block transition-all">
                  Bespoke Studio
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 block">
              OEM CAR PARTS
            </span>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link href="/parts" className="hover:text-sky-500 transition-colors">
                  Original Parts Store
                </Link>
              </li>
              <li>
                <Link href="/parts/orders" className="hover:text-sky-500 transition-colors">
                  Shipment Tracking
                </Link>
              </li>
              <li>
                <Link href="/parts" className="hover:text-sky-500 transition-colors">
                  Braking Systems (PCCB)
                </Link>
              </li>
              <li>
                <Link href="/parts" className="hover:text-sky-500 transition-colors">
                  Titanium Exhausts
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 block">
              GUARANTEES
            </span>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link href="/parts/orders" className="hover:text-sky-500 transition-colors">
                  Hologram Verification
                </Link>
              </li>
              <li>
                <Link href="/#vectoring" className="hover:text-sky-500 transition-colors">
                  Kinetic Calibration
                </Link>
              </li>
              <li>
                <Link href="/#concierge" className="hover:text-sky-500 transition-colors">
                  White-Glove Logistics
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter & Allocation Priority */}
          <div className="lg:col-span-4 space-y-4">
            <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 block">
              ATELIER DISPATCH
            </span>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Private build allocations, telemetry releases, and prototype announcements.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="client@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-white/[0.03] text-xs focus:outline-none focus:border-sky-500 text-neutral-900 dark:text-white"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 font-semibold text-xs uppercase tracking-wider hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  Join
                </button>
              </div>

              <AnimatePresence>
                {subscribed && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="flex items-center gap-1.5 text-xs text-emerald-500 font-mono"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Subscribed to Torq Dispatch.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 dark:text-neutral-400">
          <div>
            © {new Date().getFullYear()} TORQ Motors. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onOpenReserve}
              className="text-sky-600 dark:text-sky-400 hover:underline cursor-pointer font-medium"
            >
              Book a Private Viewing
            </button>
            <span className="text-neutral-300 dark:text-neutral-800">|</span>
            <a href="#inventory" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
              Fleet Inventory
            </a>
            <span className="text-neutral-300 dark:text-neutral-800">|</span>
            <a href="#concierge" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
              Concierge
            </a>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}

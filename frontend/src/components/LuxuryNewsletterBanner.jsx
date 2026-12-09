"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, CheckCircle2 } from "lucide-react";

export default function LuxuryNewsletterBanner() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const handleJoin = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail("");
  };

  return (
    <section className="py-16 bg-neutral-950 text-white border-b border-white/10">
      <div className="w-[95%] max-w-4xl mx-auto px-4 text-center space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-sky-400 uppercase">
          <Mail className="w-4 h-4" />
          <span>PRIVATE SYNDICATE DISPATCH</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold">
          Receive Early Build Allocation Briefings
        </h3>

        {!joined ? (
          <form onSubmit={handleJoin} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="collector@private-office.com"
              className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white outline-none focus:border-sky-500"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-2.5 rounded-xl bg-white text-black font-bold text-xs uppercase tracking-wider cursor-pointer"
            >
              Request Access
            </motion.button>
          </form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs font-mono text-emerald-400"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Registered for Private Syndicate Dispatches.</span>
          </motion.div>
        )}
      </div>
    </section>
  );
}

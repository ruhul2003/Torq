"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function AmbientCursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);

  const springX = useSpring(mouseX, { stiffness: 220, damping: 28 });
  const springY = useSpring(mouseY, { stiffness: 220, damping: 28 });
  const trailX = useSpring(mouseX, { stiffness: 90, damping: 24 });
  const trailY = useSpring(mouseY, { stiffness: 90, damping: 24 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const raf = requestAnimationFrame(() => setEnabled(true));

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setIsVisible(true);
    };
    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        animate={{ opacity: isVisible ? 0.24 : 0 }}
        transition={{ duration: 0.35 }}
        className="fixed top-0 left-0 pointer-events-none z-30 w-96 h-96 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl bg-[radial-gradient(circle,rgba(56,189,248,0.38)_0%,rgba(99,102,241,0.16)_45%,transparent_70%)]"
        style={{ x: springX, y: springY }}
      />
      <motion.div
        animate={{ opacity: isVisible ? 0.14 : 0 }}
        transition={{ duration: 0.45 }}
        className="fixed top-0 left-0 pointer-events-none z-30 w-64 h-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl bg-[radial-gradient(circle,rgba(34,211,238,0.45)_0%,transparent_70%)]"
        style={{ x: trailX, y: trailY }}
      />
    </>
  );
}

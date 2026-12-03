"use client";

export const LUXURY_EASE = [0.16, 1, 0.3, 1];

export const SPRING_SMOOTH = {
  type: "spring",
  stiffness: 260,
  damping: 26,
  mass: 0.9,
};

export const SPRING_SNAPPY = {
  type: "spring",
  stiffness: 420,
  damping: 30,
};

export const FADE_UP_VARIANTS = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay,
      ease: LUXURY_EASE,
    },
  }),
};

export const STAGGER_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const CARD_SCALE_VARIANTS = {
  hidden: { opacity: 0, y: 18, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: LUXURY_EASE,
    },
  },
};

export const VIEWPORT_ONCE = { once: true, margin: "-60px" };

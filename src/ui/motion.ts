import type { Variants } from "framer-motion";

export const pocketPopVariant = {
  initial: { scale: 0, opacity: 0 },
  animate: {
    scale: 1,
    opacity: 1,
    rotate: [0, 5, -5, 0],
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 25,
    },
  },
} satisfies Variants;

export const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.12,
    },
  },
} satisfies Variants;

export const furoshikiWipe = {
  initial: { clipPath: "inset(0 100% 0 0 round 24px)", opacity: 0.45 },
  animate: {
    clipPath: "inset(0 0% 0 0 round 24px)",
    opacity: 1,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
} satisfies Variants;

export const consolePulse = {
  animate: {
    boxShadow: [
      "0 0 0 rgba(0, 174, 239, 0)",
      "0 0 30px rgba(0, 174, 239, 0.28)",
      "0 0 0 rgba(0, 174, 239, 0)",
    ],
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
} satisfies Variants;

"use client";

import { motion } from "framer-motion";

interface TakeCopterIndicatorProps {
  rotation: number;
}

export function TakeCopterIndicator({ rotation }: TakeCopterIndicatorProps) {
  return (
    <motion.div
      className="sticky top-6 z-30 ml-auto hidden w-fit rounded-full border border-white/10 bg-black/35 px-4 py-3 backdrop-blur-xl md:block"
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <div className="flex items-center gap-3">
        <motion.svg style={{ rotate: rotation }} width="34" height="34" viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="8" fill="#FFD700" />
          <path d="M20 3L25 16H15L20 3Z" fill="#00AEEF" />
          <path d="M37 20L24 25V15L37 20Z" fill="#00AEEF" />
          <path d="M20 37L15 24H25L20 37Z" fill="#00AEEF" />
          <path d="M3 20L16 15V25L3 20Z" fill="#00AEEF" />
        </motion.svg>
        <div>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.32em] text-cyan-300">Take-Copter</p>
          <p className="text-sm text-white/72">Scroll velocity drives flight spin.</p>
        </div>
      </div>
    </motion.div>
  );
}

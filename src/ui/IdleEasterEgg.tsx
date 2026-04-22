"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";

import { useIdle } from "@/hooks/useIdle";
import { usePortfolioStore } from "@/store/usePortfolioStore";

export function IdleEasterEgg() {
  const isIdle = useIdle(30000);
  const pushLog = usePortfolioStore((state) => state.pushLog);

  useEffect(() => {
    if (!isIdle) return;
    pushLog("[IDLE]: Doraemon patrol drifting through the viewport.");
  }, [isIdle, pushLog]);

  return (
    <AnimatePresence>
      {isIdle ? (
        <motion.div
          className="pointer-events-none fixed bottom-28 right-6 z-40 max-w-xs rounded-[1.6rem] border border-white/10 bg-white/8 p-4 shadow-[0_25px_80px_rgba(0,0,0,0.4)] backdrop-blur-xl"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.95 }}
        >
          <div className="flex items-center gap-4">
            <motion.div animate={{ y: [0, -10, 0], rotate: [0, 2, -2, 0] }} transition={{ repeat: Number.POSITIVE_INFINITY, duration: 3.4 }}>
              <svg width="72" height="72" viewBox="0 0 130 110" fill="none">
                <ellipse cx="65" cy="48" rx="31" ry="30" fill="#00AEEF" />
                <ellipse cx="65" cy="55" rx="24" ry="22" fill="#F8FAFC" />
                <circle cx="56" cy="43" r="5" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.5" />
                <circle cx="74" cy="43" r="5" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.5" />
                <circle cx="65" cy="51" r="3.5" fill="#E60012" />
                <path d="M39 72C47 79 83 79 91 72" stroke="#E60012" strokeWidth="5" strokeLinecap="round" />
                <circle cx="65" cy="78" r="8" fill="#FFD700" stroke="#F8FAFC" strokeWidth="2" />
                <path d="M65 0L78 16H52L65 0Z" fill="#FFD700" />
              </svg>
            </motion.div>
            <div>
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.36em] text-[#ffd700]">Idle Patrol</p>
              <p className="mt-2 text-sm leading-6 text-white/72">The background guide appears after 30 seconds to keep the world feeling alive.</p>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

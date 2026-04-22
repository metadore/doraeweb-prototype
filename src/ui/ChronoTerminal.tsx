"use client";

import { motion } from "framer-motion";

import { categories } from "@/data/categories";
import { playSystemTone } from "@/hooks/playSystemTone";
import { cn } from "@/lib/utils";
import { usePortfolioStore } from "@/store/usePortfolioStore";

export function ChronoTerminal() {
  const timelineState = usePortfolioStore((state) => state.timelineState);
  const setTimelineState = usePortfolioStore((state) => state.setTimelineState);
  const logs = usePortfolioStore((state) => state.logs);

  return (
    <motion.aside
      layout
      className="fixed bottom-6 left-4 z-40 w-[min(26rem,calc(100vw-2rem))] rounded-[1.75rem] border border-white/10 bg-white/6 p-4 text-cyan-50 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
      animate={{ boxShadow: ["0 0 0 rgba(0,174,239,0)", "0 0 30px rgba(0,174,239,0.2)", "0 0 0 rgba(0,174,239,0)"] }}
      transition={{ duration: 0.8 }}
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.4em] text-cyan-300">Chrono-Terminal</p>
          <p className="text-sm text-white/70">Past / Present / Future scene bridge</p>
        </div>
        <div className="h-3 w-3 rounded-full bg-[#ffd700] shadow-[0_0_18px_rgba(255,215,0,0.7)]" />
      </div>
      <div className="grid grid-cols-3 gap-2">
        {(["PAST", "PRESENT", "FUTURE"] as const).map((state) => (
          <button
            key={state}
            type="button"
            onClick={() => {
              setTimelineState(state);
              playSystemTone(state === "PAST" ? 260 : state === "PRESENT" ? 420 : 620, 0.09);
            }}
            className={cn(
              "rounded-2xl border px-3 py-2 font-mono text-xs tracking-[0.25em] transition-all duration-300",
              timelineState === state
                ? "border-cyan-300/70 bg-cyan-400/15 text-cyan-100 shadow-[0_0_26px_rgba(0,174,239,0.35)]"
                : "border-white/10 bg-white/5 text-white/60 hover:border-white/30 hover:text-white",
            )}
          >
            {state}
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-2xl border border-white/8 bg-black/35 p-3 font-mono text-[0.68rem] leading-6 text-cyan-100/90">
        {logs.slice(0, 4).map((log) => (
          <p key={log}>{log}</p>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2 font-mono text-[0.6rem] uppercase tracking-[0.28em] text-white/45">
        {categories.slice(1).map((category) => (
          <span key={category} className="rounded-full border border-white/8 px-2 py-1">
            {category}
          </span>
        ))}
      </div>
    </motion.aside>
  );
}

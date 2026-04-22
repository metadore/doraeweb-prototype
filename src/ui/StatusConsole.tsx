"use client";

import { motion } from "framer-motion";

import { usePortfolioStore } from "@/store/usePortfolioStore";

export function StatusConsole() {
  const logs = usePortfolioStore((state) => state.logs);

  return (
    <div className="rounded-[1.6rem] border border-white/10 bg-black/35 p-5 backdrop-blur-2xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.42em] text-cyan-300">System Console</p>
          <p className="mt-1 text-sm text-white/55">Live status messages during interactions</p>
        </div>
        <div className="h-2.5 w-2.5 rounded-full bg-[#00AEEF] shadow-[0_0_18px_rgba(0,174,239,0.8)]" />
      </div>
      <div className="mt-4 space-y-3 font-mono text-sm text-cyan-100/85">
        {logs.slice(0, 6).map((log, index) => (
          <motion.p key={`${log}-${index}`} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
            {log}
          </motion.p>
        ))}
      </div>
    </div>
  );
}

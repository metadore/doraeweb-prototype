"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

import { usePortfolioStore } from "@/store/usePortfolioStore";

export function Hero() {
  const timelineState = usePortfolioStore((state) => state.timelineState);

  const timelineCopy = useMemo(
    () => ({
      PAST: "Retro lab signals, early experiments, and first-principles prototypes.",
      PRESENT: "Arcoistry in motion: chemistry, code, and art fused into a living interface.",
      FUTURE: "Speculative nuclear, biological, and quantum systems framed as tangible tools.",
    }),
    [],
  );

  return (
    <section className="relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-white/6 px-6 py-8 shadow-[0_35px_100px_rgba(0,0,0,0.45)] backdrop-blur-2xl md:px-10 md:py-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,174,239,0.18),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(230,0,18,0.16),transparent_35%)]" />
      <div className="relative grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
        <div className="space-y-6">
          <motion.p
            className="font-mono text-[0.7rem] uppercase tracking-[0.45em] text-cyan-300"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Arcoistry / Chemistry x Code x Art
          </motion.p>
          <motion.h1
            className="max-w-4xl text-[clamp(3.2rem,8vw,7rem)] font-semibold leading-[0.92] tracking-[-0.05em] text-white"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08 }}
          >
            Arcoistry
          </motion.h1>
          <motion.p
            className="max-w-2xl text-[clamp(1.1rem,2.3vw,1.5rem)] leading-8 text-white/72"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16 }}
          >
            artismchemcoder. Futuristic retro-pop systems, scientific storytelling, and Doraemon-coded interaction design rendered as a high-fidelity portfolio experience.
          </motion.p>
          <motion.p
            key={timelineState}
            className="max-w-xl rounded-2xl border border-cyan-300/20 bg-black/25 px-4 py-3 font-mono text-sm text-cyan-100/85"
            initial={{ opacity: 0, y: 16, clipPath: "inset(0 100% 0 0 round 16px)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0 0 round 16px)" }}
            transition={{ duration: 0.55 }}
          >
            {timelineCopy[timelineState]}
          </motion.p>
        </div>
        <motion.div
          className="grid gap-4 rounded-[1.8rem] border border-white/10 bg-black/25 p-5"
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.12 }}
        >
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.3em] text-white/45">Catalog</p>
              <p className="mt-2 text-3xl font-semibold text-white">126</p>
            </div>
            <div>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.3em] text-white/45">Scene Mode</p>
              <p className="mt-2 text-3xl font-semibold text-[#ffd700]">{timelineState}</p>
            </div>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-[linear-gradient(135deg,rgba(0,174,239,0.18),rgba(255,215,0,0.08),rgba(230,0,18,0.14))] p-4">
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-white/55">Signature Gadgets</p>
            <p className="mt-2 text-lg leading-8 text-white/82">Chrono-Terminal, Anywhere Door transitions, 4D Pocket cards, Take-Copter cursor, and the Arcoistry particle laboratory.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

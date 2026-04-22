"use client";

import { AnimatePresence, motion } from "framer-motion";

import { projects } from "@/data/projects";
import { playSystemTone } from "@/hooks/playSystemTone";
import { usePortfolioStore } from "@/store/usePortfolioStore";

export function GadgetManualModal() {
  const activeGadgetId = usePortfolioStore((state) => state.activeGadgetId);
  const setActiveGadgetId = usePortfolioStore((state) => state.setActiveGadgetId);
  const item = projects.find((project) => project.id === activeGadgetId);

  return (
    <AnimatePresence>
      {item ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#030712]/75 px-4 py-8 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setActiveGadgetId(null)}
        >
          <motion.div
            className="relative w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(7,11,23,0.95),rgba(6,14,28,0.94))] p-6 shadow-[0_30px_120px_rgba(0,0,0,0.55)] md:p-8"
            initial={{ scale: 0.92, opacity: 0, y: 32, clipPath: "inset(0 50% 0 50%)" }}
            animate={{ scale: 1, opacity: 1, y: 0, clipPath: "inset(0 0% 0 0%)" }}
            exit={{ scale: 0.96, opacity: 0, y: 18 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,174,239,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(230,0,18,0.14),transparent_35%)]" />
            <div className="relative flex flex-col gap-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.4em] text-[#ffd700]">Gadget Manual</p>
                  <h2 className="mt-3 text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-none text-white">{item.gadgetName}</h2>
                  <p className="mt-4 max-w-2xl text-lg leading-8 text-white/72">{item.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveGadgetId(null);
                    playSystemTone(280, 0.05);
                  }}
                  className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/75 transition hover:border-white/30 hover:text-white"
                >
                  Close
                </button>
              </div>
              <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                  <p className="font-mono text-[0.66rem] uppercase tracking-[0.35em] text-cyan-300">Project</p>
                  <h3 className="mt-3 text-2xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-4 text-base leading-8 text-white/72">{item.doraemonQuote}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/10 bg-black/35 px-3 py-1 text-sm text-white/68">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="grid gap-4 rounded-[1.5rem] border border-white/10 bg-black/30 p-5">
                  <a className="rounded-2xl border border-cyan-300/30 bg-cyan-400/10 px-4 py-4 text-white transition hover:border-cyan-300/60 hover:bg-cyan-400/15" href={item.githubUrl} target="_blank" rel="noreferrer">
                    View GitHub Repo
                  </a>
                  <a className="rounded-2xl border border-[#ffd700]/30 bg-[#ffd700]/10 px-4 py-4 text-white transition hover:border-[#ffd700]/60 hover:bg-[#ffd700]/15" href={item.liveUrl} target="_blank" rel="noreferrer">
                    Open Live Demo
                  </a>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-7 text-white/65">
                    Category: {item.category}
                    <br />
                    Timeline: {item.timeline}
                    <br />
                    Protocol: Doraemon-inspired manual page aesthetic with glassmorphic overlays.
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

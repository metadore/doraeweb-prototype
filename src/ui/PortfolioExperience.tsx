"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";

import { ChronoTerminal } from "@/ui/ChronoTerminal";
import { BackgroundMedia } from "@/ui/BackgroundMedia";
import { CustomCursor } from "@/ui/CustomCursor";
import { DoorTransition } from "@/ui/DoorTransition";
import { FilterBar } from "@/ui/FilterBar";
import { FloatingDoraemon } from "@/ui/FloatingDoraemon";
import { GadgetGrid } from "@/ui/GadgetGrid";
import { GadgetManualModal } from "@/ui/GadgetManualModal";
import { Hero } from "@/ui/Hero";
import { IdleEasterEgg } from "@/ui/IdleEasterEgg";
import { StatusConsole } from "@/ui/StatusConsole";
import { TakeCopterIndicator } from "@/ui/TakeCopterIndicator";
import { usePortfolioStore } from "@/store/usePortfolioStore";

const SceneCanvas = dynamic(() => import("@/canvas/SceneCanvas").then((mod) => mod.SceneCanvas), {
  ssr: false,
});

export function PortfolioExperience() {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 22, stiffness: 180 });
  const rotation = useTransform(smoothVelocity, [-2400, 0, 2400], [-360, 0, 360]);
  const [takeCopterRotation, setTakeCopterRotation] = useState(0);

  const timelineState = usePortfolioStore((state) => state.timelineState);
  const filterCategory = usePortfolioStore((state) => state.filterCategory);
  const activeGadgetId = usePortfolioStore((state) => state.activeGadgetId);
  const pushLog = usePortfolioStore((state) => state.pushLog);

  useMotionValueEvent(rotation, "change", (value) => setTakeCopterRotation(value));

  useEffect(() => {
    const id = window.setInterval(() => {
      pushLog(`[SYSTEM]: ${timelineState} inventory stable. Filter ${filterCategory} online.`);
    }, 9000);

    return () => window.clearInterval(id);
  }, [filterCategory, pushLog, timelineState]);

  const timelineRibbon = useMemo(
    () => [
      "Anywhere Door transitions active",
      "Take-Copter scroll stabilizer online",
      "Arcoistry particle field responsive",
      "Doraemon background patrol in orbit",
    ],
    [],
  );

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#030712] text-white">
      <BackgroundMedia />
      <SceneCanvas />
      <FloatingDoraemon />
      <CustomCursor />
      <DoorTransition
        key={`${timelineState}-${activeGadgetId ?? "scene"}`}
        label={activeGadgetId ? "Opening Gadget Manual" : `Scene Shift: ${timelineState}`}
      />
      <GadgetManualModal />
      <IdleEasterEgg />
      <ChronoTerminal />
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1440px] flex-col gap-8 px-4 pb-28 pt-6 md:px-8 lg:px-10">
        <Hero />
        <motion.div
          className="overflow-hidden rounded-full border border-white/10 bg-white/6 px-4 py-3 backdrop-blur-xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28 }}
        >
          <motion.div
            className="flex gap-10 whitespace-nowrap font-mono text-[0.7rem] uppercase tracking-[0.32em] text-white/60"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 22, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          >
            {[...timelineRibbon, ...timelineRibbon].map((item, index) => (
              <span key={`${item}-${index}`}>{item}</span>
            ))}
          </motion.div>
        </motion.div>
        <div className="grid gap-6 lg:grid-cols-[1fr_22rem] lg:items-start">
          <div className="space-y-6">
            <TakeCopterIndicator rotation={takeCopterRotation} />
            <FilterBar />
            <GadgetGrid />
          </div>
          <div className="space-y-6">
            <StatusConsole />
            <section className="rounded-[1.7rem] border border-white/10 bg-white/6 p-5 backdrop-blur-xl">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.38em] text-[#ffd700]">Retro-Pop Brief</p>
              <p className="mt-4 text-base leading-8 text-white/70">
                Doraemon motifs are used here as UX language: bell-yellow highlights, pocket emergence motion, door-shutter transitions, and a friendly flying guide in the atmospheric background.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

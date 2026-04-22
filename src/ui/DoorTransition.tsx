"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface DoorTransitionProps {
  label?: string;
}

export function DoorTransition({ label = "Anywhere Door engaged" }: DoorTransitionProps) {
  const leftRef = useRef<HTMLDivElement | null>(null);
  const rightRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!leftRef.current || !rightRef.current || !textRef.current) return;

    const timeline = gsap.timeline();
    timeline
      .set([leftRef.current, rightRef.current], { xPercent: 0, autoAlpha: 1 })
      .set(textRef.current, { autoAlpha: 0, scale: 0.9 })
      .to([leftRef.current, rightRef.current], {
        xPercent: (index: number) => (index === 0 ? 0 : 0),
        duration: 0.45,
      })
      .to(textRef.current, { autoAlpha: 1, scale: 1, duration: 0.2 }, "<")
      .to([leftRef.current, rightRef.current], {
        clipPath: (index: number) =>
          index === 0 ? "inset(0 0 0 0)" : "inset(0 0 0 0)",
        duration: 0.01,
      })
      .to([leftRef.current, rightRef.current], {
        xPercent: (index: number) => (index === 0 ? -102 : 102),
        duration: 0.75,
        ease: "power4.inOut",
      })
      .to(textRef.current, { autoAlpha: 0, duration: 0.2 }, "<0.15")
      .set([leftRef.current, rightRef.current], { autoAlpha: 0 });

    return () => {
      timeline.kill();
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[120] overflow-hidden" aria-hidden="true">
      <div
        ref={leftRef}
        className="absolute inset-y-0 left-0 w-1/2 border-r border-white/10 bg-[linear-gradient(180deg,rgba(0,174,239,0.92),rgba(3,7,18,0.95))] opacity-0 shadow-[0_0_60px_rgba(0,174,239,0.45)]"
      />
      <div
        ref={rightRef}
        className="absolute inset-y-0 right-0 w-1/2 border-l border-white/10 bg-[linear-gradient(180deg,rgba(230,0,18,0.92),rgba(3,7,18,0.95))] opacity-0 shadow-[0_0_60px_rgba(230,0,18,0.35)]"
      />
      <div ref={textRef} className="absolute inset-0 flex items-center justify-center opacity-0">
        <div className="rounded-full border border-[#ffd700]/60 bg-black/60 px-6 py-3 font-mono text-xs uppercase tracking-[0.45em] text-[#ffd700] backdrop-blur-xl">
          {label}
        </div>
      </div>
    </div>
  );
}

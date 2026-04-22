"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [isPointerDown, setIsPointerDown] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const smoothX = useSpring(x, { damping: 28, stiffness: 320, mass: 0.35 });
  const smoothY = useSpring(y, { damping: 28, stiffness: 320, mass: 0.35 });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    const updatePointerMode = () => setIsFinePointer(mediaQuery.matches);

    updatePointerMode();
    mediaQuery.addEventListener("change", updatePointerMode);

    const onMove = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);

      const target = event.target as HTMLElement | null;
      setIsInteractive(
        Boolean(
          target?.closest(
            "a, button, input, textarea, select, summary, [role='button'], [data-cursor='interactive']",
          ),
        ),
      );
    };

    const onDown = () => setIsPointerDown(true);
    const onUp = () => setIsPointerDown(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });

    return () => {
      mediaQuery.removeEventListener("change", updatePointerMode);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [x, y]);

  useEffect(() => {
    document.documentElement.classList.toggle("has-custom-cursor", isFinePointer);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [isFinePointer]);

  if (!isFinePointer) {
    return null;
  }

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[140] h-12 w-12 -translate-x-1/2 -translate-y-1/2"
        style={{ x: smoothX, y: smoothY }}
        animate={{
          rotate: 360,
          scale: isPointerDown ? 0.88 : isInteractive ? 1.18 : 1,
        }}
        transition={{
          rotate: { duration: 3.2, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
          scale: { duration: 0.18, ease: "easeOut" },
        }}
      >
        <svg viewBox="0 0 48 48" className="h-full w-full drop-shadow-[0_0_18px_rgba(0,174,239,0.65)]">
          <circle cx="24" cy="24" r="8" fill="#FFD700" opacity="0.95" />
          <circle cx="24" cy="24" r="15" fill="none" stroke={isInteractive ? "#FFD700" : "#00AEEF"} strokeWidth="2.2" opacity="0.95" />
          <path d="M24 3L29 18H19L24 3Z" fill="#00AEEF" />
          <path d="M45 24L30 29V19L45 24Z" fill="#00AEEF" />
          <path d="M24 45L19 30H29L24 45Z" fill="#00AEEF" />
          <path d="M3 24L18 19V29L3 24Z" fill="#00AEEF" />
        </svg>
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[139] h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/60 bg-white/10"
        style={{ x: smoothX, y: smoothY }}
        animate={{
          scale: isPointerDown ? 0.7 : isInteractive ? 0.45 : 1,
          opacity: isInteractive ? 0.25 : 0.75,
        }}
        transition={{ duration: 0.16, ease: "easeOut" }}
      />
    </>
  );
}

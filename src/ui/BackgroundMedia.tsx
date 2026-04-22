"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export function BackgroundMedia() {
  const [videoReady, setVideoReady] = useState(false);
  const [videoMissing, setVideoMissing] = useState(false);

  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(0,174,239,0.16),transparent_22%),radial-gradient(circle_at_84%_18%,rgba(255,215,0,0.12),transparent_18%),linear-gradient(180deg,#061120_0%,#030712_70%,#02040b_100%)]" />

      <video
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${videoReady && !videoMissing ? "opacity-35" : "opacity-0"}`}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onCanPlay={() => setVideoReady(true)}
        onError={() => setVideoMissing(true)}
      >
        <source src="/videos/doraemon-city.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-x-0 bottom-0 h-[34vh] bg-[linear-gradient(180deg,transparent,rgba(3,7,18,0.15)_18%,rgba(3,7,18,0.9)_100%)]" />

      <div className="absolute inset-x-0 bottom-0 h-[30vh]">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(3,7,18,0.15)_12%,rgba(3,7,18,0.78)_100%)]" />
        <div className="absolute bottom-0 left-0 right-0 flex items-end gap-2 opacity-80">
          {Array.from({ length: 22 }).map((_, index) => (
            <div
              key={index}
              className="relative flex-1 rounded-t-[8px] bg-[linear-gradient(180deg,rgba(10,18,35,0.2),rgba(5,10,20,0.94))]"
              style={{
                height: `${16 + ((index * 13) % 40)}%`,
                boxShadow: index % 3 === 0 ? "0 0 24px rgba(0,174,239,0.08)" : undefined,
              }}
            >
              <div className="absolute inset-x-[18%] top-[18%] bottom-[22%] grid grid-cols-2 gap-1 opacity-55">
                {Array.from({ length: 10 }).map((__, pane) => (
                  <span
                    key={pane}
                    className="rounded-[2px]"
                    style={{
                      background:
                        pane % 3 === 0 ? "rgba(255,215,0,0.5)" : pane % 2 === 0 ? "rgba(154,230,255,0.28)" : "rgba(255,255,255,0.12)",
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <motion.div
        className="absolute right-[-8vw] top-[6vh] h-[38rem] w-[38rem] opacity-[0.16] blur-[1px] md:h-[46rem] md:w-[46rem]"
        animate={{ y: [0, -14, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 520 520" className="h-full w-full">
          <defs>
            <radialGradient id="doraGlow" cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor="#8BE7FF" stopOpacity="0.95" />
              <stop offset="62%" stopColor="#00AEEF" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#00AEEF" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="doraBlue" x1="90" y1="70" x2="340" y2="360">
              <stop stopColor="#64DDFF" />
              <stop offset="0.5" stopColor="#00AEEF" />
              <stop offset="1" stopColor="#0077B6" />
            </linearGradient>
          </defs>
          <circle cx="260" cy="250" r="150" fill="url(#doraGlow)" />
          <ellipse cx="260" cy="220" rx="122" ry="118" fill="url(#doraBlue)" />
          <ellipse cx="260" cy="253" rx="92" ry="88" fill="#F8FAFC" fillOpacity="0.92" />
          <ellipse cx="223" cy="197" rx="24" ry="24" fill="#F8FAFC" />
          <ellipse cx="297" cy="197" rx="24" ry="24" fill="#F8FAFC" />
          <circle cx="225" cy="199" r="7" fill="#09111F" />
          <circle cx="295" cy="199" r="7" fill="#09111F" />
          <circle cx="260" cy="228" r="12" fill="#E60012" />
          <path d="M260 240V298" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
          <path d="M178 271H236" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          <path d="M284 271H342" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          <path d="M186 302C208 326 312 326 334 302" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
          <path d="M168 334C188 352 332 352 352 334" stroke="#E60012" strokeWidth="18" strokeLinecap="round" />
          <circle cx="260" cy="365" r="26" fill="#FFD700" fillOpacity="0.95" />
          <circle cx="260" cy="365" r="13" fill="#FFF1A8" fillOpacity="0.55" />
          <path d="M260 339V380" stroke="#7C4A00" strokeWidth="4" strokeLinecap="round" />
          <path d="M205 114L232 150H178L205 114Z" fill="#FFD700" fillOpacity="0.95" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute left-[6vw] top-[14vh] opacity-[0.14]"
        animate={{ x: [0, 12, 0], y: [0, -10, 0] }}
        transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      >
        <svg width="180" height="70" viewBox="0 0 180 70" fill="none">
          <ellipse cx="56" cy="38" rx="30" ry="10" fill="rgba(255,255,255,0.2)" />
          <ellipse cx="88" cy="31" rx="32" ry="12" fill="rgba(255,255,255,0.14)" />
          <ellipse cx="120" cy="38" rx="34" ry="11" fill="rgba(255,255,255,0.16)" />
        </svg>
      </motion.div>

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,7,18,0.18),rgba(3,7,18,0.48)_45%,rgba(3,7,18,0.88))]" />

      {videoMissing ? (
        <div className="absolute left-6 top-6 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 font-mono text-[0.65rem] uppercase tracking-[0.28em] text-white/45 backdrop-blur-xl">
          Add `/public/videos/doraemon-city.mp4` for live city motion
        </div>
      ) : null}
    </div>
  );
}

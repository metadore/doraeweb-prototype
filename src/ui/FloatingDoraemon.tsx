"use client";

import { motion } from "framer-motion";

interface FloatingDoraemonProps {
  count?: number;
}

const paths = [
  "M0,60 C120,20 240,20 360,60 S600,100 720,45",
  "M0,110 C160,50 280,140 430,80 S680,30 860,90",
  "M0,35 C140,100 280,0 420,60 S620,120 760,50",
];

function DoraemonFigure({
  delay,
  duration,
  top,
  scale,
  reverse,
}: {
  delay: number;
  duration: number;
  top: string;
  scale: number;
  reverse?: boolean;
}) {
  return (
    <motion.div
      className="absolute left-[-16rem]"
      style={{ top, scale }}
      initial={{ x: reverse ? "110vw" : "-16rem", y: 0, opacity: 0 }}
      animate={{
        x: reverse ? "-20rem" : "122vw",
        y: [0, -30, 12, -20, 0],
        rotate: [0, 4, -5, 2, 0],
        opacity: [0, 0.95, 0.95, 0],
      }}
      transition={{ duration, delay, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
    >
      <svg width="196" height="150" viewBox="0 0 196 150" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bodyBlue" x1="44" y1="28" x2="144" y2="110" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4DD4FF" />
            <stop offset="0.55" stopColor="#00AEEF" />
            <stop offset="1" stopColor="#007FBC" />
          </linearGradient>
          <radialGradient id="bellGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(100 109) rotate(90) scale(18 18)">
            <stop stopColor="#FFF2A8" />
            <stop offset="1" stopColor="#FFD700" />
          </radialGradient>
        </defs>
        <ellipse cx="78" cy="76" rx="54" ry="30" fill="#00AEEF" opacity="0.15" />
        <ellipse cx="118" cy="52" rx="60" ry="16" fill="#9AE6FF" opacity="0.09" />
        <path d="M8 74C26 58 42 60 58 76" stroke="rgba(154,230,255,0.25)" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 10" />
        <path d="M0 84C24 68 44 72 66 92" stroke="rgba(255,215,0,0.22)" strokeWidth="6" strokeLinecap="round" strokeDasharray="1 14" />
        <g filter="url(#shadow)">
          <ellipse cx="98" cy="59" rx="46" ry="44" fill="url(#bodyBlue)" />
          <ellipse cx="98" cy="71" rx="35" ry="33" fill="#F8FAFC" />
          <ellipse cx="98" cy="105" rx="27" ry="21" fill="url(#bellGlow)" opacity="0.22" />
          <path d="M58 97C67 106 129 106 138 97" stroke="#E60012" strokeWidth="9" strokeLinecap="round" />
          <circle cx="100" cy="107" r="11" fill="url(#bellGlow)" stroke="#F8FAFC" strokeWidth="2.5" />
          <path d="M100 97V113" stroke="#7C4A00" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M83 55C83 48 88 43 95 43C102 43 107 48 107 55" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="84" cy="50" r="7.8" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.8" />
          <circle cx="112" cy="50" r="7.8" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.8" />
          <circle cx="85" cy="51" r="2.1" fill="#0F172A" />
          <circle cx="111" cy="51" r="2.1" fill="#0F172A" />
          <circle cx="98" cy="61" r="4.8" fill="#E60012" />
          <path d="M98 66V84" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M66 78H88" stroke="#0F172A" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M108 78H130" stroke="#0F172A" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M68 86C77 95 119 95 128 86" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M74 20L89 38H59L74 20Z" fill="#FFD700" />
          <rect x="65" y="37" width="18" height="17" rx="8.5" fill="#E5E7EB" opacity="0.7" />
        </g>
        <ellipse cx="146" cy="36" rx="18" ry="9" fill="rgba(255,255,255,0.08)" />
        <ellipse cx="160" cy="42" rx="11" ry="5" fill="rgba(255,255,255,0.06)" />
        <defs>
          <filter id="shadow" x="36" y="0" width="124" height="128" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#00AEEF" floodOpacity="0.22" />
          </filter>
        </defs>
      </svg>
    </motion.div>
  );
}

export function FloatingDoraemon({ count = 4 }: FloatingDoraemonProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(0,174,239,0.12),transparent_20%),radial-gradient(circle_at_85%_18%,rgba(255,215,0,0.08),transparent_16%),radial-gradient(circle_at_65%_70%,rgba(230,0,18,0.08),transparent_18%)]" />
      <svg className="absolute inset-0 h-full w-full opacity-[0.12]" viewBox="0 0 860 160" preserveAspectRatio="none">
        {paths.map((path, index) => (
          <path key={path} d={path} stroke="url(#flight)" strokeWidth="1.2" fill="none" strokeDasharray="8 16" transform={`translate(0 ${index * 180})`} />
        ))}
        <defs>
          <linearGradient id="flight" x1="0" y1="0" x2="860" y2="0">
            <stop stopColor="#00AEEF" />
            <stop offset="0.5" stopColor="#FFD700" />
            <stop offset="1" stopColor="#E60012" />
          </linearGradient>
        </defs>
      </svg>
      <motion.div
        className="absolute inset-x-0 top-[10%] h-px bg-[linear-gradient(90deg,transparent,rgba(154,230,255,0.7),transparent)]"
        animate={{ x: ["-10%", "10%", "-10%"], opacity: [0.35, 0.75, 0.35] }}
        transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      {Array.from({ length: count }).map((_, index) => (
        <DoraemonFigure
          key={index}
          delay={index * 3.8}
          duration={16 + index * 2}
          top={`${10 + index * 18}%`}
          scale={0.8 + index * 0.08}
          reverse={index % 2 === 1}
        />
      ))}
    </div>
  );
}

"use client";

import { motion } from "framer-motion";

import { categories } from "@/data/categories";
import { playSystemTone } from "@/hooks/playSystemTone";
import { cn } from "@/lib/utils";
import { usePortfolioStore } from "@/store/usePortfolioStore";

export function FilterBar() {
  const filterCategory = usePortfolioStore((state) => state.filterCategory);
  const setFilterCategory = usePortfolioStore((state) => state.setFilterCategory);

  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => (
        <motion.button
          key={category}
          type="button"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            setFilterCategory(category);
            playSystemTone(category === "All" ? 300 : 520, 0.07);
          }}
          className={cn(
            "rounded-full border px-4 py-2 text-sm transition-all duration-300",
            filterCategory === category
              ? "border-[#ffd700]/60 bg-[#ffd700]/14 text-[#fff3b1] shadow-[0_0_24px_rgba(255,215,0,0.22)]"
              : "border-white/10 bg-white/5 text-white/70 hover:border-cyan-300/40 hover:text-white",
          )}
        >
          {category}
        </motion.button>
      ))}
    </div>
  );
}

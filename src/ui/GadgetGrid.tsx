"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Grid, type CellComponentProps } from "react-window";
import { type CSSProperties, useMemo, useState } from "react";

import { projects } from "@/data/projects";
import { useMeasure } from "@/hooks/useMeasure";
import { playSystemTone } from "@/hooks/playSystemTone";
import { cn } from "@/lib/utils";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import type { ProjectItem } from "@/types/project";

import { furoshikiWipe, pocketPopVariant } from "./motion";

const CARD_WIDTH = 300;
const CARD_HEIGHT = 290;
const GRID_HEIGHT = 930;

function GadgetCard({ item, style }: { item: ProjectItem; style: CSSProperties }) {
  const setActiveGadgetId = usePortfolioStore((state) => state.setActiveGadgetId);
  const pushLog = usePortfolioStore((state) => state.pushLog);
  const [isHovered, setIsHovered] = useState(false);
  const [isFlashing, setIsFlashing] = useState(false);

  return (
    <div style={style} className="p-3">
      <motion.button
        type="button"
        variants={pocketPopVariant}
        initial="initial"
        animate="animate"
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        whileHover={{ y: -5, scale: 1.05 }}
        onClick={() => {
          setIsFlashing(true);
          setTimeout(() => setIsFlashing(false), 100);
          setActiveGadgetId(item.id);
          pushLog(`[SELECT]: ${item.title} linked to ${item.gadgetName}.`);
          playSystemTone(560, 0.08);
        }}
        className={cn(
          "group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[1.7rem] border border-white/10 bg-white/5 p-5 text-left shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-[20px] transition-all duration-300",
          isFlashing && "bg-[#ffd700]/35",
        )}
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02)), linear-gradient(135deg, rgba(0,174,239,0.18), rgba(255,255,255,0.02), rgba(230,0,18,0.14))",
          boxShadow: isHovered ? "0 0 30px rgba(0, 174, 239, 0.33)" : undefined,
        }}
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.35em] text-cyan-300">{item.timeline}</p>
              <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
            </div>
            <div className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-white/55">{item.category}</div>
          </div>
          <p className="mt-4 line-clamp-4 text-sm leading-7 text-white/68">{item.description}</p>
        </div>
        <div className="mt-6">
          <p className="text-sm text-[#ffd700]">{item.gadgetName}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {item.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-white/58">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <AnimatePresence>
          {isHovered ? (
            <motion.div
              className="absolute bottom-5 left-5 right-5 rounded-2xl border border-cyan-300/20 bg-[#03101d]/92 p-3 font-mono text-xs leading-6 text-cyan-100"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
            >
              &ldquo;{item.doraemonQuote}&rdquo;
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}

function Cell({
  columnIndex,
  rowIndex,
  style,
  items,
  columnCount,
}: CellComponentProps<{ items: ProjectItem[]; columnCount: number }>) {
  const index = rowIndex * columnCount + columnIndex;
  const item = items[index];

  if (!item) {
    return <div style={style} />;
  }

  return <GadgetCard item={item} style={style} />;
}

export function GadgetGrid() {
  const timelineState = usePortfolioStore((state) => state.timelineState);
  const filterCategory = usePortfolioStore((state) => state.filterCategory);
  const { ref, size } = useMeasure<HTMLDivElement>();

  const filteredProjects = useMemo(
    () =>
      projects.filter((project) => {
        const timelineMatch = project.timeline === timelineState;
        const categoryMatch = filterCategory === "All" || project.category === filterCategory;
        return timelineMatch && categoryMatch;
      }),
    [filterCategory, timelineState],
  );

  const columnCount = Math.max(1, Math.min(4, Math.floor((size.width || CARD_WIDTH) / CARD_WIDTH)));
  const rowCount = Math.ceil(filteredProjects.length / columnCount);
  const gridWidth = size.width || columnCount * CARD_WIDTH;

  return (
    <motion.section
      key={`${timelineState}-${filterCategory}`}
      variants={furoshikiWipe}
      initial="initial"
      animate="animate"
      className="rounded-[2rem] border border-white/10 bg-black/30 p-4 shadow-[0_30px_90px_rgba(0,0,0,0.42)] backdrop-blur-2xl md:p-5"
    >
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.38em] text-cyan-300">Gadget Catalog</p>
          <h2 className="mt-2 text-[clamp(1.8rem,3vw,2.8rem)] font-semibold text-white">Virtualized inventory of Doraemon-coded experiments</h2>
        </div>
        <p className="font-mono text-sm text-white/55">{filteredProjects.length} visible cards</p>
      </div>
      <div ref={ref} className="w-full">
        {size.width > 0 ? (
          <Grid
            className="overflow-auto"
            cellComponent={Cell}
            cellProps={{ items: filteredProjects, columnCount }}
            columnCount={columnCount}
            columnWidth={Math.floor(gridWidth / columnCount)}
            defaultHeight={GRID_HEIGHT}
            defaultWidth={gridWidth}
            rowCount={rowCount}
            rowHeight={CARD_HEIGHT}
            style={{ height: Math.min(GRID_HEIGHT, Math.max(330, rowCount * CARD_HEIGHT)), width: gridWidth }}
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.slice(0, 6).map((item) => (
              <GadgetCard key={item.id} item={item} style={{}} />
            ))}
          </div>
        )}
      </div>
    </motion.section>
  );
}

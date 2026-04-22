import { create } from "zustand";

import type { ProjectCategory, TimelineState } from "@/types/project";

interface PortfolioStore {
  timelineState: TimelineState;
  activeGadgetId: string | null;
  filterCategory: ProjectCategory;
  logs: string[];
  setTimelineState: (timelineState: TimelineState) => void;
  setActiveGadgetId: (activeGadgetId: string | null) => void;
  setFilterCategory: (filterCategory: ProjectCategory) => void;
  pushLog: (message: string) => void;
}

const initialLogs = [
  "[SYSTEM]: Loading Gadget Inventory... 126 items found.",
  "[PORT]: Doraemon retro-pop shell online.",
  "[R3F]: Background visualizer synced to Chrono-Terminal.",
];

export const usePortfolioStore = create<PortfolioStore>((set) => ({
  timelineState: "PRESENT",
  activeGadgetId: null,
  filterCategory: "All",
  logs: initialLogs,
  setTimelineState: (timelineState) =>
    set((state) => ({
      timelineState,
      logs: [
        `[TIME]: Chrono-Terminal switched to ${timelineState}.`,
        `[SCENE]: ${timelineState} visual environment rendering.`,
        ...state.logs,
      ].slice(0, 10),
    })),
  setActiveGadgetId: (activeGadgetId) =>
    set((state) => ({
      activeGadgetId,
      logs: activeGadgetId
        ? [`[MANUAL]: Opening gadget dossier for ${activeGadgetId}.`, ...state.logs].slice(0, 10)
        : [`[MANUAL]: Closing gadget dossier.`, ...state.logs].slice(0, 10),
    })),
  setFilterCategory: (filterCategory) =>
    set((state) => ({
      filterCategory,
      logs: [
        `[FILTER]: Calibrating catalog to ${filterCategory}.`,
        ...state.logs,
      ].slice(0, 10),
    })),
  pushLog: (message) =>
    set((state) => ({
      logs: [message, ...state.logs].slice(0, 10),
    })),
}));

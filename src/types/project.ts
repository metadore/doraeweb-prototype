export type TimelineState = "PAST" | "PRESENT" | "FUTURE";

export type ProjectCategory =
  | "All"
  | "Coding"
  | "Research"
  | "Chemistry"
  | "Art / Design"
  | "Biology"
  | "Nuclear Science";

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  category: Exclude<ProjectCategory, "All">;
  timeline: TimelineState;
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  gadgetName: string;
  doraemonQuote: string;
}

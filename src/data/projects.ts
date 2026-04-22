import type { ProjectItem } from "@/types/project";

const categories = [
  "Coding",
  "Research",
  "Chemistry",
  "Art / Design",
  "Biology",
  "Nuclear Science",
] as const;

const timelines = ["PAST", "PRESENT", "FUTURE"] as const;

const titleSeeds = [
  "Quantum Bloom Interface",
  "Catalyst Pattern Engine",
  "Retro Reactor Console",
  "Genome Atlas Viewer",
  "Molecule Rhythm Synth",
  "Neutron Garden Sim",
  "Glass Circuit Archive",
  "Orbital Color Lab",
  "Synapse Cartographer",
  "Atomic Storyboard",
  "Bell Signal Analyzer",
  "Pocket Field Mapper",
  "Timewave Compiler",
  "Cellular Dream Printer",
  "Research Note Automator",
  "Prism Lattice Generator",
  "BioSignal Observatory",
  "Future Matter Studio",
];

const gadgetSeeds = [
  "4D Pocket Compiler",
  "Take-Copter Mapper",
  "Time Furoshiki Engine",
  "Anywhere Door Relay",
  "Memory Bread Index",
  "Big Light Renderer",
  "Small Light Optimizer",
  "Translation Jelly Parser",
  "Bamboo Beacon",
  "Dream Camera Toolkit",
];

const quoteSeeds = [
  "Invent first, refine twice, and keep the joy visible.",
  "Curiosity is the shortest route to impossible things.",
  "Every prototype deserves one brave leap into the future.",
  "When systems feel magical, the engineering is doing its job.",
  "Make the hard science feel weightless.",
  "Tiny details are where wonder becomes trust.",
];

const tagSets = [
  ["Next.js", "TypeScript", "Motion"],
  ["React", "Visualization", "Data"],
  ["Three.js", "Shaders", "Interaction"],
  ["Python", "Automation", "API"],
  ["Research", "Simulation", "Design System"],
  ["Bioinformatics", "Modeling", "Analytics"],
  ["Chemistry", "UX", "Creative Coding"],
  ["Nuclear", "Experimental", "Dashboard"],
];

export const projects: ProjectItem[] = Array.from({ length: 126 }, (_, index) => {
  const category = categories[index % categories.length];
  const timeline = timelines[index % timelines.length];
  const title = titleSeeds[index % titleSeeds.length];
  const gadgetName = gadgetSeeds[index % gadgetSeeds.length];
  const tagSet = tagSets[index % tagSets.length];
  const batch = Math.floor(index / titleSeeds.length) + 1;

  return {
    id: `gadget-${index + 1}`,
    title: `${title} ${String(batch).padStart(2, "0")}`,
    description:
      `${title} is a high-fidelity ${category.toLowerCase()} build inside the Arcoistry universe, balancing scientific rigor, cinematic motion, and tactile interface feedback across ${timeline.toLowerCase()}-leaning concepts.`,
    category,
    timeline,
    tags: [...tagSet, timeline, `Batch-${batch}`],
    githubUrl: `https://github.com/your-github/${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${index + 1}`,
    liveUrl: `https://example.com/${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${index + 1}`,
    gadgetName,
    doraemonQuote: quoteSeeds[index % quoteSeeds.length],
  };
});
